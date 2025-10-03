import admin from 'firebase-admin';

// admin.initializeApp({
//   credential: admin.credential.cert('./config/firebase-admin.json')
// });


export default pushNotification = async ({
  title,
  body,
  tokens,
  data = {}
}) => {
  try {
    await admin.messaging().sendEachForMulticast({
      notification: { title, body },
      data,
      tokens
    });
  } catch (e) {

  }
};
