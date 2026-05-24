"use client";

import { Plus, Search, Filter, MoreHorizontal, Mail, Phone, ShoppingBag, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/StoreContext";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function CustomersPage() {
  const { customers, orders } = useStore();

  const handleGenerateBill = (customer) => {
    const customerOrders = orders.filter(o => o.customer === customer.name);
    const latestOrder = customerOrders.length > 0 ? customerOrders[0] : null;

    const doc = new jsPDF();
    
    // --- Header Banner ---
    // Draw a dark slate blue banner
    doc.setFillColor(30, 41, 59); // slate-800
    doc.rect(0, 0, 210, 40, 'F');
    
    // Header Text
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(255, 255, 255);
    doc.text("STYLESYNC", 14, 20);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(200, 200, 200);
    doc.text("123 Fashion Street, Retail City", 14, 26);
    doc.text("contact@stylesync.com | +91 12345 67890", 14, 32);

    // INVOICE Text right aligned
    doc.setFont("helvetica", "bold");
    doc.setFontSize(28);
    doc.setTextColor(255, 255, 255);
    doc.text("INVOICE", 195, 26, null, null, "right");

    // --- Customer Info & Invoice Meta ---
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42); // slate-900
    doc.text("BILL TO:", 14, 55);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105); // slate-600
    doc.text(customer.name, 14, 61);
    if (customer.email) doc.text(customer.email, 14, 66);
    if (customer.phone) doc.text(customer.phone, 14, 71);

    if (latestOrder) {
      doc.setFont("helvetica", "bold");
      doc.setTextColor(15, 23, 42);
      doc.text("INVOICE DETAILS:", 130, 55);
      
      doc.setFont("helvetica", "normal");
      doc.setTextColor(71, 85, 105);
      doc.text(`Invoice No:`, 130, 61);
      doc.text(latestOrder.id, 195, 61, null, null, "right");
      
      doc.text(`Invoice Date:`, 130, 66);
      doc.text(latestOrder.date, 195, 66, null, null, "right");
      
      doc.text(`Status:`, 130, 71);
      doc.setTextColor(22, 163, 74); // green
      doc.text("PAID", 195, 71, null, null, "right");
      
      const tableData = [];
      if (latestOrder.items && latestOrder.items.length > 0) {
        latestOrder.items.forEach(item => {
          const itemTotal = item.price * item.qty;
          tableData.push([item.name, `Rs. ${item.price.toFixed(2)}`, item.qty, `Rs. ${itemTotal.toFixed(2)}`]);
        });
      } else {
        tableData.push(["Miscellaneous Clothing", latestOrder.total, 1, latestOrder.total]);
      }

      autoTable(doc, {
        startY: 85,
        head: [[
          { content: 'ITEM DESCRIPTION', styles: { halign: 'left' } }, 
          { content: 'UNIT PRICE', styles: { halign: 'right' } }, 
          { content: 'QTY', styles: { halign: 'center' } }, 
          { content: 'TOTAL', styles: { halign: 'right' } }
        ]],
        body: tableData,
        theme: 'plain',
        headStyles: { 
          fillColor: [248, 250, 252], // slate-50
          textColor: [71, 85, 105], // slate-600
          fontStyle: 'bold',
          fontSize: 9,
          cellPadding: 4,
        },
        bodyStyles: {
          textColor: [15, 23, 42],
          fontSize: 10,
          cellPadding: 4,
          borderBottomWidth: 0.1,
          borderBottomColor: [226, 232, 240] // slate-200
        },
        columnStyles: {
          0: { cellWidth: 80, halign: 'left' },
          1: { halign: 'right' },
          2: { halign: 'center' },
          3: { halign: 'right' }
        },
        margin: { top: 85, right: 14, bottom: 20, left: 14 }
      });

      // --- Totals Section ---
      const finalY = doc.lastAutoTable.finalY + 10;
      
      doc.setFillColor(248, 250, 252); // slate-50 Background for totals
      doc.rect(120, finalY, 76, 30, 'F');
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      
      // Calculate subtotal from total string to fake it if it's mock data
      const totalNum = parseFloat(latestOrder.total.replace(/[^0-9.-]+/g,""));
      const sub = totalNum / 1.08;
      const tax = totalNum - sub;
      
      doc.text("Subtotal:", 125, finalY + 8);
      doc.text(`Rs. ${sub.toFixed(2)}`, 190, finalY + 8, null, null, "right");
      
      doc.text("Tax (8%):", 125, finalY + 14);
      doc.text(`Rs. ${tax.toFixed(2)}`, 190, finalY + 14, null, null, "right");
      
      // Divider
      doc.setDrawColor(203, 213, 225); // slate-300
      doc.line(125, finalY + 18, 190, finalY + 18);
      
      // Grand Total
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(15, 23, 42);
      doc.text("Total:", 125, finalY + 25);
      doc.setTextColor(59, 130, 246); // blue-500
      // Replace unsupported Rupee symbol with Rs. to prevent spacing/box issues in jsPDF
      const displayTotal = latestOrder.total.replace('₹', 'Rs. ');
      doc.text(displayTotal, 190, finalY + 25, null, null, "right");
      
      // --- Footer ---
      doc.setFont("helvetica", "italic");
      doc.setFontSize(9);
      doc.setTextColor(148, 163, 184); // slate-400
      doc.text("Thank you for shopping with StyleSync! We hope to see you again soon.", 105, 280, null, null, "center");
    } else {
      doc.setFont("helvetica", "normal");
      doc.setTextColor(15, 23, 42);
      doc.text(`No recent orders found for this customer.`, 14, 90);
    }

    doc.save(`${customer.name.replace(/\s+/g, '_')}_Invoice.pdf`);
  };
  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Customers</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your customer database and loyalty program.</p>
        </div>
        <button className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20">
          <Plus className="h-4 w-4" />
          Add Customer
        </button>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col overflow-hidden">
        {/* Filters bar */}
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50/50">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search customers..." 
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors">
              <Filter className="h-4 w-4 text-slate-500" />
              Filter
            </button>
            <button className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors">
              Export CSV
            </button>
          </div>
        </div>

        {/* Customer List */}
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-sm">
                <th className="px-6 py-4 font-medium text-slate-500">Customer</th>
                <th className="px-6 py-4 font-medium text-slate-500">Contact Info</th>
                <th className="px-6 py-4 font-medium text-slate-500">Orders</th>
                <th className="px-6 py-4 font-medium text-slate-500">Total Spent</th>
                <th className="px-6 py-4 font-medium text-slate-500">Last Visit</th>
                <th className="px-6 py-4 font-medium text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full border border-slate-200 overflow-hidden bg-slate-100 flex-shrink-0">
                        <img src={customer.avatar} alt={customer.name} className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{customer.name}</div>
                        <div className="text-xs text-slate-500">{customer.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Mail className="h-3.5 w-3.5 text-slate-400" />
                        {customer.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Phone className="h-3.5 w-3.5 text-slate-400" />
                        {customer.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-900 font-medium">
                      <ShoppingBag className="h-4 w-4 text-slate-400" />
                      {customer.orders}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-emerald-600">
                    ₹{customer.totalSpent.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {customer.lastVisit}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleGenerateBill(customer)}
                        title="Generate Bill"
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 rounded-md transition-colors"
                      >
                        <FileText className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors opacity-0 group-hover:opacity-100">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-slate-200 flex items-center justify-between bg-slate-50/50">
          <p className="text-sm text-slate-500">Showing <span className="font-medium text-slate-900">1</span> to <span className="font-medium text-slate-900">{customers.length}</span> of <span className="font-medium text-slate-900">{customers.length}</span> results</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-sm font-medium text-slate-500 bg-white border border-slate-200 rounded-md hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
