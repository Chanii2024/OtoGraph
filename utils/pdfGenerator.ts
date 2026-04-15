import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function generatePDF(elementId: string, fileName: string = "portfolio.pdf") {
    const element = document.getElementById(elementId);
    if (!element) return;

    try {
        const canvas = await html2canvas(element, {
            scale: 2, // Higher scale for better quality
            useCORS: true, // Enable CORS for images
            backgroundColor: "#ffffff",
        });

        const imgData = canvas.toDataURL("image/png");

        // A4 dimensions in mm
        const pdfWidth = 210;
        const pdfHeight = 297;

        const pdf = new jsPDF("p", "mm", "a4");
        const imgProps = pdf.getImageProperties(imgData);

        const pdfImgWidth = pdfWidth;
        const pdfImgHeight = (imgProps.height * pdfImgWidth) / imgProps.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfImgWidth, pdfImgHeight);
        pdf.save(fileName);
    } catch (error) {
        console.error("Error generating PDF:", error);
        alert("Failed to generate PDF. check console for details.");
    }
}
