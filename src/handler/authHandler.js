const bcrypt = require('bcrypt');
const generateToken = require('../middlewares/generateToken');

let userRepository;

exports.setUserRepository = (repo) => {
  userRepository = repo;
};

exports.register = async (req, res) => {
  if (!userRepository) {
    return res.status(500).json({ message: 'Sunucu Hatası' });
  }
  const { email, password } = req.body;
  const existing = await userRepository.findOne({ where: { email } });
  if (existing) return res.status(400).json({ message: 'Kullanıcı Zaten Mevcut' });
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = userRepository.create({ email, password: hashedPassword });
  await userRepository.save(user);
  res.status(201).json({ message: 'Kullanıcı Başarıyla Kaydedildi' });
};

exports.login = async (req, res) => {
  if(!userRepository)  {
    return res.status(500).json({ message: 'Sunucu Hatası' });
  }

  const { email, password } = req.body;
  const user = await userRepository.findOne({ where: { email } });
  if (!user) {
    return res.status(400).json({ message: 'Email veya Şifre Hatalı' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: 'Email veya Şifre Hatalı' });
  }
  const token = generateToken(user);
  res.json({ token, message: 'Giriş Yapıldı' });
};
