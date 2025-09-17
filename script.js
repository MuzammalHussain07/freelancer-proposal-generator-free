function scrollToTool() {
  document.getElementById("tool").scrollIntoView({ behavior: "smooth" });
}

function generateProposal() {
  const jobText = document.getElementById("jobInput").value.trim();
  if (!jobText) {
    alert("Please paste a job description first!");
    return;
  }

  const proposalHTML = `
    <h2 class="text-xl font-bold">Project Proposal</h2>
    <p><strong>Summary:</strong> ${jobText.slice(0, 250)}...</p>
    <h3 class="mt-3 font-semibold">Deliverables</h3>
    <ul class="list-disc ml-6">
      <li>Requirement Analysis</li>
      <li>Design & Development</li>
      <li>Testing & Delivery</li>
      <li>Support</li>
    </ul>
    <p class="mt-2"><strong>Timeline:</strong> 2–3 weeks</p>
    <p><strong>Price:</strong> USD 1200</p>
    <p class="mt-4">Prepared by <strong>YourBrand</strong></p>
  `;

  document.getElementById("proposalContent").innerHTML = proposalHTML;

  const upworkHTML = `
    <h2 class="text-xl font-bold">Upwork Proposal</h2>
    <p>Dear Client,</p>
    <p>I reviewed your job carefully:</p>
    <blockquote>${jobText.slice(0, 200)}...</blockquote>
    <p>My approach includes:</p>
    <ul class="list-disc ml-6">
      <li>Understanding your requirements</li>
      <li>Step-by-step execution</li>
      <li>Transparent communication</li>
      <li>Final delivery + revisions</li>
    </ul>
    <p class="mt-2"><strong>Timeline:</strong> 2–3 weeks</p>
    <p><strong>Cost:</strong> USD 1200</p>
    <p class="mt-4">Best regards,<br><strong>Your Name</strong></p>
  `;
  document.getElementById("upworkProposal").innerHTML = upworkHTML;

  document.getElementById("proposalSection").classList.remove("hidden");
}

function downloadPDF(elementId, filename) {
  const element = document.getElementById(elementId);
  const opt = {
    margin: 0.5,
    filename: filename,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
  };
  html2pdf().from(element).set(opt).save();
}

function downloadPPTX() {
  let pptx = new PptxGenJS();
  let slide = pptx.addSlide();
  slide.addText("Freelancer Proposal", { x:1, y:0.5, fontSize:24, bold:true });
  slide.addText("Summary", { x:0.5, y:1.5, fontSize:18 });
  slide.addText(document.getElementById("jobInput").value.slice(0, 200) + "...", { x:0.5, y:2, fontSize:14, w:8 });

  let slide2 = pptx.addSlide();
  slide2.addText("Deliverables", { x:0.5, y:0.5, fontSize:18, bold:true });
  slide2.addText(["Requirement Analysis", "Design & Development", "Testing & Delivery", "Support"], { x:1, y:1, fontSize:14, bullet:true });

  let slide3 = pptx.addSlide();
  slide3.addText("Timeline & Price", { x:0.5, y:0.5, fontSize:18, bold:true });
  slide3.addText("Timeline: 2–3 weeks\nPrice: USD 1200", { x:0.5, y:1.5, fontSize:16 });

  pptx.writeFile({ fileName: "Proposal-Slides.pptx" });
}
