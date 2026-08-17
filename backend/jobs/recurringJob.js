import cron from 'node-cron';
import Expense from '../models/Expense.js';

const startRecurringJob = () => {
  cron.schedule('0 0 * * *', async () => {
    try {
      const today = new Date();
      today.setHours(23, 59, 59, 999);

      // Find all recurring template expenses that are now due
      const dueExpenses = await Expense.find({
        isRecurring: true,
        nextDue: { $lte: today }
      });

      for (const template of dueExpenses) {
        // Create an instance for this month (non-recurring copy so it doesn't spawn children)
        await Expense.create({
          user: template.user,
          title: template.title,
          amount: template.amount,
          category: template.category,
          date: template.nextDue,
          note: template.note,
          isRecurring: false
        });

        // Advance the template's nextDue by one month
        const newNextDue = new Date(template.nextDue);
        newNextDue.setMonth(newNextDue.getMonth() + 1);
        template.nextDue = newNextDue;
        await template.save();
      }

      if (dueExpenses.length > 0) {
        console.log(`[Cron] ✅ Created ${dueExpenses.length} recurring expense(s)`);
      }
    } catch (err) {
      console.error('[Cron] ❌ Recurring job error:', err.message);
    }
  });

  console.log('[Cron] Recurring expenses job scheduled (daily at midnight)');
};

export default startRecurringJob;
