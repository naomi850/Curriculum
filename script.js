function generatePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const profile = document.getElementById("profile").value;
  const education = document.getElementById("education").value;
  const experience = document.getElementById("experience").value;
  const skills = document.getElementById("skills").value;

  let y = 20;

  doc.setFontSize(18);
  doc.text(name, 20, y);

  y += 10;
  doc.setFontSize(11);
  doc.text(`Correo: ${email}`, 20, y);
  y += 6;
  doc.text(`Teléfono: ${phone}`, 20, y);

  y += 12;
  doc.setFontSize(18);
  doc.text("Perfil profesional", 20, y);
  y += 6;
  doc.setFontSize(20);
  doc.text(profile, 20, y, { maxWidth: 170 });

  y += 14;
  doc.setFontSize(16);
  doc.text("Educación", 20, y);
  y += 6;
  doc.setFontSize(11);
  doc.text(education, 20, y, { maxWidth: 170 });

  y += 14;
  doc.setFontSize(19);
  doc.text("Experiencia laboral", 20, y);
  y += 6;
  doc.setFontSize(18);
  doc.text(experience, 20, y, { maxWidth: 170 });

  y += 14;
  doc.setFontSize(18);
  doc.text("Habilidades", 20, y);
  y += 6;
  doc.setFontSize(16);
  doc.text(skills, 20, y, { maxWidth: 170 });

  doc.save("Curriculum.pdf");
}