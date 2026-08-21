import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import nodemailer from 'nodemailer';
import crypto from 'crypto';

// Secretele trebuie să fie în environment (ex: din panoul de control al hostingului)
const MARIA_EMAIL = 'folfamaria@yahoo.com';
const MARIA_PHONE = '0745240799';

// Stocare în memorie pentru a simula o bază de date (se va reseta la repornirea serverului)
const appointmentsStore = new Map();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware pentru parsarea JSON din corpul request-ului
  app.use(express.json());

  // API endpoint pentru a obține sloturile rezervate
  app.get('/api/booked-slots', (req, res) => {
    const booked = Array.from(appointmentsStore.values()).map(apt => ({
      date: apt.date,
      time: apt.time
    }));
    res.json({ success: true, data: booked });
  });

  // API endpoint pentru programări (Client -> Terapeut)
  app.post('/api/book', async (req, res) => {
    try {
      const { name, phone, email, service, date, time } = req.body;

      if (!name || !phone || !email || !service || !date || !time) {
        return res.status(400).json({ success: false, message: 'Toate câmpurile sunt obligatorii.' });
      }

      const isBooked = Array.from(appointmentsStore.values()).some(
        apt => apt.date === date && apt.time === time
      );
      if (isBooked) {
        return res.status(400).json({ success: false, message: 'Acest interval orar a fost deja rezervat. Vă rugăm să alegeți altă oră.' });
      }

      const id = crypto.randomUUID();
      const appointment = { id, name, phone, email, service, date, time, status: 'pending' };
      appointmentsStore.set(id, appointment);

      const therapistMessage = `Nouă cerere de programare:
Nume: ${name}
Telefon: ${phone}
Email: ${email}
Serviciu: ${service}
Data: ${date}
Ora: ${time}
ID Confirmare: ${id}`;

      const clientMessage = `Bună, ${name}! Am primit solicitarea ta de programare pentru ${service} (Data: ${date}, Ora: ${time}). Solicitarea a fost trimisă și urmează confirmarea. Mulțumesc, Folfa Maria!`;

      const isConfigured = !!process.env.EMAIL_PASS;
      
      if (!isConfigured) {
        console.log('--- MOCK SENDING (Lipsesc variabilele de mediu) ---');
        console.log(`[TERAPEUT] Trimis email catre Maria:\n`, therapistMessage);
        console.log(`[CLIENT] Trimis email catre: ${email}\n`, clientMessage);
        
        return res.json({ 
          success: true, 
          isSimulated: true,
          message: 'Sistemul funcționează în modul SIMULARE. Solicitarea a fost salvată, dar email-ul nu poate fi expediat real deoarece lipsește parola din setări (Variabilele de Mediu).',
          appointmentId: id
        });
      }

      // Configurare Transporter Email (Yahoo SMTP optimizat)
      const transporter = nodemailer.createTransport({
        host: 'smtp.mail.yahoo.com',
        port: 465,
        secure: true,
        auth: {
          user: MARIA_EMAIL,
          pass: process.env.EMAIL_PASS,
        }
      });

      // 1. Notificare Terapeut (Maria)
      await transporter.sendMail({
        from: MARIA_EMAIL,
        to: MARIA_EMAIL,
        subject: `Programare nouă - ${name}`,
        text: therapistMessage
      });

      // 2. Notificare Client
      await transporter.sendMail({
        from: MARIA_EMAIL,
        to: email,
        subject: `Solicitare Programare Masaj - Urmează confirmarea`,
        text: clientMessage
      });

      res.json({ success: true, message: 'Programarea a fost trimisă cu succes!' });

    } catch (error) {
      console.error('Eroare la trimiterea programării:', error);
      res.status(500).json({ success: false, message: 'A apărut o eroare la trimiterea programării.' });
    }
  });

  // API endpoint pentru a obține programările (Admin)
  app.get('/api/appointments', (req, res) => {
    res.json({ success: true, data: Array.from(appointmentsStore.values()) });
  });

  // API endpoint pentru confirmarea programării (Terapeut -> Client)
  app.post('/api/confirm/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const appointment = appointmentsStore.get(id);

      if (!appointment) {
        return res.status(404).json({ success: false, message: 'Programarea nu a fost găsită.' });
      }

      appointment.status = 'confirmed';
      appointmentsStore.set(id, appointment);

      const clientMessage = `Bună, ${appointment.name}! Programarea ta pentru ${appointment.service} pe data de ${appointment.date} la ora ${appointment.time} a fost CONFIRMATĂ. Te aștept cu drag! - Folfa Maria`;

      const isConfigured = !!process.env.EMAIL_PASS;
      
      if (!isConfigured) {
        console.log('--- MOCK SENDING CONFIRMATION ---');
        console.log(`[CLIENT] Trimis email de confirmare catre: ${appointment.email}\n`, clientMessage);
        return res.json({ 
          success: true, 
          isSimulated: true, 
          message: 'Sistemul funcționează în modul SIMULARE. Programarea a fost confirmată în sistem, dar email-ul nu poate fi expediat real deoarece lipsește parola.' 
        });
      }

      const transporter = nodemailer.createTransport({
        host: 'smtp.mail.yahoo.com',
        port: 465,
        secure: true,
        auth: { user: MARIA_EMAIL, pass: process.env.EMAIL_PASS }
      });

      // Notificare Confirmare Client
      await transporter.sendMail({
        from: MARIA_EMAIL,
        to: appointment.email,
        subject: `Programare Confirmată - Folfa Maria Masaj Terapeutic`,
        text: clientMessage
      });

      res.json({ success: true, message: 'Confirmare trimisă cu succes!' });

    } catch (error) {
      console.error('Eroare la confirmare:', error);
      res.status(500).json({ success: false, message: 'A apărut o eroare la confirmarea programării.' });
    }
  });

  // Vite middleware pentru dezvoltare
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Servirea fișierelor statice în producție
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serverul rulează pe portul ${PORT}`);
  });
}

startServer();
