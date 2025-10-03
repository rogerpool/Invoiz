import mongoose from 'mongoose';
import { InvoiceModel } from '../../models/Invoice/index.js';

export const reportAnalysis = async (req, res) => {
  
  let {startDate, endDate} = req.body
  let user_id = req.user_id
  console.log(user_id)

  const result = await InvoiceModel.aggregate([
    {
      $match: {
        user_id: mongoose.Types.ObjectId(user_id),
        created_at: { $gte: startDate, $lte: endDate }
      }
    },
    {
      $group: {
        _id: { year: "$year", month: "$month" },
        total_sell: { $sum: "$invo_total" },
        monthly_profit: { $sum: "$invo_profit" },
      }
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  // Yearly totals
  console.log(result)
  const yearly = result.reduce((acc, cur) => {
    acc.total_sell += cur.total_sell;
    acc.total_profit += cur.monthly_profit;
    return acc;
  }, { total_sell: 0, total_profit: 0 });
  console.log(yearly)

  // Calculate recent months comparison
  const now = new Date();
  const startRecent = new Date(now.getFullYear(), now.getMonth() - 2 + 1, 1);

  const recent = result.filter(r => {
    const rDate = new Date(r._id.year, r._id.month - 1);
    return rDate >= startRecent;
  });

  const prior = result.filter(r => {
    const rDate = new Date(r._id.year, r._id.month - 1);
    return rDate < startRecent;
  });

  res.status(200).json( {
    monthly: result,
    yearly,
    recent,
    prior
  })
}
