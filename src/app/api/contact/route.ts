import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const { name, email, phone, spaceType, message } = await req.json();

        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            secure: true, // Use SSL for port 465
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const mailOptions = {
            from: process.env.SMTP_USER,
            to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
            subject: `New Lead: ${name} - ${spaceType || 'General Inquiry'}`,
            text: `
                New Project Inquiry
                -------------------
                Name: ${name}
                Email: ${email}
                Phone: ${phone}
                Type of Space: ${spaceType || 'N/A'}
                Message: ${message || 'No additional details provided.'}
            `,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="utf-8">
                    <style>
                        .email-container {
                            max-width: 600px;
                            margin: 0 auto;
                            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
                            background-color: #fdfcf6;
                            color: #0d3b3c;
                            border: 1px solid #e5e7eb;
                            border-radius: 12px;
                            overflow: hidden;
                        }
                        .header {
                            background-color: #0d3b3c;
                            padding: 30px;
                            text-align: center;
                        }
                        .content {
                            padding: 40px;
                        }
                        .footer {
                            background-color: #f3f4f6;
                            padding: 20px;
                            text-align: center;
                            font-size: 12px;
                            color: #6b7280;
                        }
                        .label {
                            font-size: 10px;
                            text-transform: uppercase;
                            letter-spacing: 0.1em;
                            font-weight: bold;
                            color: #b8860b;
                            margin-bottom: 4px;
                        }
                        .value {
                            font-size: 16px;
                            margin-bottom: 24px;
                            color: #0d3b3c;
                        }
                        .divider {
                            height: 1px;
                            background-color: #e5e7eb;
                            margin: 20px 0;
                        }
                    </style>
                </head>
                <body>
                    <div class="email-container">
                        <div class="header">
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 0.05em;">Wallnut STOREYS</h1>
                        </div>
                        <div class="content">
                            <h2 style="font-size: 20px; margin-top: 0; margin-bottom: 30px; border-bottom: 2px solid #b8860b; padding-bottom: 10px; display: inline-block;">New Project Inquiry</h2>
                            
                            <div>
                                <div class="label">Client Name</div>
                                <div class="value">${name}</div>
                            </div>
                            
                            <div style="display: flex; gap: 40px;">
                                <div style="flex: 1;">
                                    <div class="label">Phone Number</div>
                                    <div class="value">${phone}</div>
                                </div>
                                <div style="flex: 1;">
                                    <div class="label">Email Address</div>
                                    <div class="value">${email}</div>
                                </div>
                            </div>
                            
                            <div>
                                <div class="label">Type of Space</div>
                                <div class="value">${spaceType || 'N/A'}</div>
                            </div>
                            
                            <div class="divider"></div>
                            
                            <div>
                                <div class="label">Additional Details</div>
                                <div class="value" style="background: #ffffff; padding: 15px; border-radius: 8px; border: 1px solid #e5e7eb; line-height: 1.6;">
                                    ${message || 'No additional details provided.'}
                                </div>
                            </div>
                        </div>
                        <div class="footer">
                            &copy; ${new Date().getFullYear()} Wallnut Storeys. All rights reserved.
                        </div>
                    </div>
                </body>
                </html>
            `,
        };

        await transporter.sendMail(mailOptions);

        // --- Auto-Reply to User ---
        const userMailOptions = {
            from: process.env.SMTP_USER,
            to: email,
            subject: `Greetings from Wallnut Storeys!`,
            text: `Hi ${name}, thank you for contacting Wallnut Storeys. We have received your inquiry and our team will get back to you within 24 to 48 hours.`,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="utf-8">
                    <style>
                        .email-container {
                            max-width: 600px;
                            margin: 0 auto;
                            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
                            background-color: #fdfcf6;
                            color: #0d3b3c;
                            border: 1px solid #e5e7eb;
                            border-radius: 12px;
                            overflow: hidden;
                        }
                        .header {
                            background-color: #0d3b3c;
                            padding: 30px;
                            text-align: center;
                        }
                        .content {
                            padding: 40px;
                            text-align: center;
                        }
                        .footer {
                            background-color: #f3f4f6;
                            padding: 20px;
                            text-align: center;
                            font-size: 12px;
                            color: #6b7280;
                        }
                    </style>
                </head>
                <body>
                    <div class="email-container">
                        <div class="header">
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 0.05em;">Wallnut STOREYS</h1>
                        </div>
                        <div class="content">
                            <h2 style="color: #0d3b3c; margin-top: 0;">Thank You, ${name}!</h2>
                            <p style="font-size: 16px; line-height: 1.6; color: #0d3b3c;">
                                We've received your inquiry about your ${spaceType || 'space'} and we're excited to help you bring your vision to life.
                            </p>
                            <p style="font-size: 16px; line-height: 1.6; color: #0d3b3c; margin-top: 20px;">
                                Our team is already reviewing your details. <strong>We will contact you personally within the next 24 to 48 hours.</strong>
                            </p>
                            <div style="margin-top: 30px; height: 1px; background: #e5e7eb;"></div>
                            <p style="margin-top: 30px; font-style: italic; color: #b8860b;">
                                "Every space tells a story. Let's make yours beautiful."
                            </p>
                        </div>
                        <div class="footer">
                            &copy; ${new Date().getFullYear()} Wallnut Storeys. All rights reserved.
                        </div>
                    </div>
                </body>
                </html>
            `,
        };

        await transporter.sendMail(userMailOptions);

        return NextResponse.json({ success: true, message: 'Emails sent successfully' }, { status: 200 });
    } catch (error) {
        console.error('Email Error:', error);
        return NextResponse.json({ success: false, error: 'Failed to send email' }, { status: 500 });
    }
}
