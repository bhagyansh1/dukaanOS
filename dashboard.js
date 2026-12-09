(function(){
 const key='dukaanDemoProducts';
 const defaultProducts=[
  {product:'Premium Rice 5kg',sku:'GR-005',price:420,qty:24},
  {product:'Tea 250g',sku:'TE-025',price:145,qty:8},
  {product:'Cooking Oil 1L',sku:'CO-001',price:165,qty:31}
 ];
 function load(){try{return JSON.parse(localStorage.getItem(key))||defaultProducts}catch(e){return defaultProducts}}
 function save(items){localStorage.setItem(key,JSON.stringify(items))}
 function render(){
  const rows=document.getElementById('productRows');if(!rows)return;
  const items=load();rows.innerHTML=items.map(p=>`<tr><td>${escapeHtml(p.product)}</td><td>${escapeHtml(p.sku||'—')}</td><td>₹${Number(p.price).toLocaleString('en-IN')}</td><td>${Number(p.qty)}</td><td><span class="status-pill">${Number(p.qty)<=10?'LOW STOCK':'IN STOCK'}</span></td></tr>`).join('');
  const count=document.getElementById('productCount');if(count)count.textContent=128+items.length-defaultProducts.length;
  const low=document.getElementById('lowStock');if(low)low.textContent=String(items.filter(p=>Number(p.qty)<=10).length+4).padStart(2,'0');
 }
 function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 const form=document.getElementById('productForm');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form));const items=load();items.push({product:d.product,sku:d.sku,price:Number(d.price),qty:Number(d.qty)});save(items);render();form.reset();});
 const bill=document.getElementById('createBill');
 if(bill)bill.addEventListener('click',()=>{const amount=Number(document.getElementById('billAmount').value);const msg=document.getElementById('billMessage');if(!amount||amount<1){msg.textContent='Enter a valid amount to create a sample bill.';return;}msg.textContent='Sample bill created: ₹'+amount.toLocaleString('en-IN')+'. No payment was collected.';document.getElementById('ordersValue').textContent=String(Number(document.getElementById('ordersValue').textContent)+1);});
 render();
})();