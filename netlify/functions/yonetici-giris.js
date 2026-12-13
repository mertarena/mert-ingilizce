exports.handler = async (event) => {
  try{
    const { sifre } = JSON.parse(event.body || '{}');
    const dogru = process.env.ADMIN_SIFRE || '';
    if(sifre && dogru && sifre === dogru){
      return { statusCode: 200, body: JSON.stringify({ ok:true }) };
    }
    return { statusCode: 401, body: JSON.stringify({ ok:false }) };
  }catch(e){ return { statusCode: 500, body: JSON.stringify({ ok:false }) }; }
};