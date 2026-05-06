// PayPal integration — depends on supabase.js being loaded first
// PayPal SDK loaded via <script> tag in HTML head with real client-id

// Donation button — used on donate.html
function initDonateButton(goalId, amount) {
  paypal.Buttons({
    createOrder: function(data, actions) {
      return actions.order.create({
        purchase_units: [{ amount: { value: String(amount) } }]
      });
    },
    onApprove: async function(data, actions) {
      await actions.order.capture();
      await logDonation(amount, goalId);
      alert('Thank you for your donation!');
      location.reload();
    },
    onError: function(err) {
      console.error('PayPal donate error:', err);
      alert('Payment error. Please try again.');
    }
  }).render('#paypal-donate-button');
}

// Store checkout button — used on store.html
function initStoreButton(itemName, price, containerId) {
  paypal.Buttons({
    createOrder: function(data, actions) {
      return actions.order.create({
        purchase_units: [{ description: itemName, amount: { value: String(price) } }]
      });
    },
    onApprove: async function(data, actions) {
      await actions.order.capture();
      const { error } = await supabase
        .from('orders')
        .insert([{ item: itemName, amount: price, created_at: new Date().toISOString() }]);
      if (error) console.error('Order log error:', error);
      alert('Order confirmed! We\'ll follow up with details.');
    },
    onError: function(err) {
      console.error('PayPal store error:', err);
      alert('Payment error. Please try again.');
    }
  }).render('#' + containerId);
}
