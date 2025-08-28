// ========================================
// GÉNÉRATEUR DE PDF DRIV'N COOK
// ========================================

// Configuration globale pour html2pdf
const PDF_CONFIG = {
    margin: [15, 15, 15, 15],
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
};

// ========================================
// FONCTION POUR VENTES.HTML
// ========================================

function generateSalesPDF() {
    try {
        // Vérifier que html2pdf est disponible
        if (typeof html2pdf === 'undefined') {
            alert('❌ Erreur : La bibliothèque PDF n\'est pas chargée. Veuillez recharger la page.');
            return;
        }

        const revenue = document.getElementById('userRevenue').textContent;
        const totalItems = document.getElementById('totalItemsSold').textContent;
        const bestItem = document.getElementById('bestSellingItem').textContent;
        const currentDate = new Date().toLocaleDateString('fr-FR');
        const currentTime = new Date().toLocaleTimeString('fr-FR');

        // Récupérer les données du tableau des items vendus et les traiter
        const tableRows = document.querySelectorAll('#itemsSoldTable tr');
        let tableRowsHTML = '';
        
        tableRows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length === 4) {
                const product = cells[0].textContent.trim();
                const quantity = cells[1].textContent.trim();
                const price = cells[2].textContent.trim();
                const revenue = cells[3].textContent.trim();
                
                // Ne traiter que les lignes avec des données valides
                if (product && product !== 'Chargement des données...') {
                    tableRowsHTML += `
                        <tr style="border-bottom: 1px solid #eee;">
                            <td style="border: 1px solid #ddd; padding: 12px; text-align: left; color: #333; font-weight: 500;">${product}</td>
                            <td style="border: 1px solid #ddd; padding: 12px; text-align: center; color: #e74c3c; font-weight: 600;">${quantity}</td>
                            <td style="border: 1px solid #ddd; padding: 12px; text-align: center; color: #333;">${price}</td>
                            <td style="border: 1px solid #ddd; padding: 12px; text-align: center; color: #333; font-weight: 600;">${revenue}</td>
                        </tr>
                    `;
                }
            }
        });

        // Créer le contenu HTML pour le PDF
        const pdfContent = `
            <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 800px;">
                <div style="text-align: center; border-bottom: 2px solid #e74c3c; padding-bottom: 20px; margin-bottom: 30px;">
                    <h1 style="color: #e74c3c; margin: 0; font-size: 28px;">DRIV'N COOK</h1>
                    <h2 style="color: #333; margin: 10px 0; font-size: 22px;">Rapport des Ventes</h2>
                    <p style="color: #666; margin: 5px 0; font-size: 14px;">Généré le ${currentDate} à ${currentTime}</p>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h3 style="color: #333; border-bottom: 1px solid #ddd; padding-bottom: 10px; font-size: 18px;">Résumé des Performances</h3>
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 20px;">
                        <div style="text-align: center; padding: 20px; background: #f8f9fa; border-radius: 8px; border: 1px solid #e1e5e9;">
                            <div style="font-size: 24px; font-weight: bold; color: #e74c3c;">${revenue}</div>
                            <div style="color: #666; font-size: 14px;">Revenus Totaux</div>
                        </div>
                        <div style="text-align: center; padding: 20px; background: #f8f9fa; border-radius: 8px; border: 1px solid #e1e5e9;">
                            <div style="font-size: 24px; font-weight: bold; color: #2196F3;">${totalItems}</div>
                            <div style="color: #666; font-size: 14px;">Items Vendus</div>
                        </div>
                        <div style="text-align: center; padding: 20px; background: #f8f9fa; border-radius: 8px; border: 1px solid #e1e5e9;">
                            <div style="font-size: 24px; font-weight: bold; color: #4CAF50;">${bestItem}</div>
                            <div style="color: #666; font-size: 14px;">Produit le Plus Vendu</div>
                        </div>
                    </div>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h3 style="color: #333; border-bottom: 1px solid #ddd; padding-bottom: 10px; font-size: 18px;">Détail des Ventes par Produit</h3>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 20px; border: 1px solid #ddd;">
                        <thead>
                            <tr style="background: #f8f9fa;">
                                <th style="border: 1px solid #ddd; padding: 12px; text-align: left; color: #333; font-weight: 600; font-size: 14px;">Produit</th>
                                <th style="border: 1px solid #ddd; padding: 12px; text-align: center; color: #333; font-weight: 600; font-size: 14px;">Quantité Vendue</th>
                                <th style="border: 1px solid #ddd; padding: 12px; text-align: center; color: #333; font-weight: 600; font-size: 14px;">Prix Unitaire</th>
                                <th style="border: 1px solid #ddd; padding: 12px; text-align: center; color: #333; font-weight: 600; font-size: 14px;">Revenus Générés</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tableRowsHTML}
                        </tbody>
                    </table>
                </div>
                
                <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
                    <p style="margin: 5px 0;"><strong>Note :</strong> Ce rapport est basé sur une estimation des ventes calculée à partir du revenu total.</p>
                    <p style="margin: 5px 0;">DRIV'N COOK - Solution de gestion pour services franchisés</p>
                </div>
            </div>
        `;

        // Configuration spécifique pour ce PDF
        const opt = {
            ...PDF_CONFIG,
            filename: `rapport-ventes-${currentDate.replace(/\//g, '-')}.pdf`
        };

        // Générer le PDF
        html2pdf().set(opt).from(pdfContent).save().then(() => {
            console.log('✅ Rapport des ventes PDF généré avec succès !');
        }).catch((error) => {
            console.error('❌ Erreur lors de la génération du PDF:', error);
            alert('❌ Erreur lors de la génération du PDF. Vérifiez la console pour plus de détails.');
        });

    } catch (error) {
        console.error('❌ Erreur dans generateSalesPDF:', error);
        alert('❌ Erreur lors de la génération du PDF: ' + error.message);
    }
}