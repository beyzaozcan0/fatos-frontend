import "./App.css";
import { useRef, useState } from "react";

import ablaFoto from "./assets/kamera.png";
import kurdele from "./assets/kurdele.png";
import kelebek from "./assets/kelebek.png";
import kedi from "./assets/kedi.png";
import cicek from "./assets/cicek.png";
import cd from "./assets/cd.png";
import yildiz from "./assets/yildiz.png";
import suluk from "./assets/suluk.png";
import pati from "./assets/pati.png";
import mum from "./assets/mum.png";
import lale from "./assets/lale.png";
import ay from "./assets/ay.png";
import seker from "./assets/seker.png";
import sailor from "./assets/sailor.png";
import music from "./assets/music.mp3";
import musicrecord from "./assets/musicrecord.png";

import annen from "./assets/annen.png";
import asli from "./assets/asli.png";
import baban from "./assets/baban.png";
import beyza from "./assets/beyza.png";
import buse from "./assets/buse.png";
import cagatay from "./assets/cagatay.png";
import cagla from "./assets/cagla.png";
import dilara from "./assets/dilara.png";
import ecrin from "./assets/ecrin.png";

import tulipBg from "./assets/tulip-bg.jpg";

import cagatayPolaroidFrame from "./assets/cagatay/polaroid-frame.png";
import cagatayNote from "./assets/cagatay/cagatay-note.png";

import c1 from "./assets/cagatay/foto1.jpeg";
import c2 from "./assets/cagatay/foto2.jpeg";
import c3 from "./assets/cagatay/foto3.jpeg";
import c4 from "./assets/cagatay/foto4.jpeg";
import c5 from "./assets/cagatay/foto5.jpeg";
import c6 from "./assets/cagatay/foto6.jpeg";
import c7 from "./assets/cagatay/foto7.jpeg";
import c8 from "./assets/cagatay/foto8.jpeg";
import c9 from "./assets/cagatay/foto9.jpeg";
import c10 from "./assets/cagatay/foto10.jpeg";
import c11 from "./assets/cagatay/foto11.jpeg";
import c12 from "./assets/cagatay/foto12.jpeg";
import c13 from "./assets/cagatay/foto13.jpeg";
import c14 from "./assets/cagatay/foto14.jpeg";
import c15 from "./assets/cagatay/foto15.jpeg";
import c16 from "./assets/cagatay/foto16.jpeg";
import c17 from "./assets/cagatay/foto17.jpeg";
import c18 from "./assets/cagatay/foto18.jpeg";
import c19 from "./assets/cagatay/foto19.jpeg";
import c20 from "./assets/cagatay/foto20.jpeg";
import c21 from "./assets/cagatay/foto21.jpeg";
import c22 from "./assets/cagatay/foto22.jpeg";
import c23 from "./assets/cagatay/foto23.jpeg";
import c24 from "./assets/cagatay/foto24.jpeg";
import c25 from "./assets/cagatay/foto25.jpeg";
import c26 from "./assets/cagatay/foto26.jpeg";
import c27 from "./assets/cagatay/foto27.jpeg";
import c28 from "./assets/cagatay/foto28.jpeg";
import sticker1 from "./assets/cagatay/sticker1.png";
import sticker2 from "./assets/cagatay/sticker2.png";
import sticker3 from "./assets/cagatay/sticker3.png";
import sticker4 from "./assets/cagatay/sticker4.png";
import sticker5 from "./assets/cagatay/sticker5.png";
import sticker6 from "./assets/cagatay/sticker6.png";
import sticker7 from "./assets/cagatay/sticker7.png";
import sticker8 from "./assets/cagatay/sticker8.png";
import sticker9 from "./assets/cagatay/sticker9.png";

import caglaFrame from "./assets/cagla/polaroid-frame.png";
import caglaNote from "./assets/cagla/cagla-note.png";
import cgSticker1 from "./assets/cagla/sticker1.png";
import cgSticker2 from "./assets/cagla/sticker2.png";
import cgSticker3 from "./assets/cagla/sticker3.png";
import cgSticker4 from "./assets/cagla/sticker4.png";
import cgSticker5 from "./assets/cagla/sticker5.png";
import cg1 from "./assets/cagla/foto1.jpeg";
import cg2 from "./assets/cagla/foto2.jpeg";
import cg3 from "./assets/cagla/foto3.jpeg";
import cg4 from "./assets/cagla/foto4.jpeg";
import cg5 from "./assets/cagla/foto5.jpeg";
import cg6 from "./assets/cagla/foto6.jpeg";
import cg7 from "./assets/cagla/foto7.jpeg";
import cg8 from "./assets/cagla/foto8.jpeg";
import cg9 from "./assets/cagla/foto9.jpeg";
import cg10 from "./assets/cagla/foto10.jpeg";
import cg11 from "./assets/cagla/foto11.jpeg";
import cg12 from "./assets/cagla/foto12.jpeg";
import cg13 from "./assets/cagla/foto13.jpeg";
import cg14 from "./assets/cagla/foto14.jpeg";
import cg15 from "./assets/cagla/foto15.jpeg";
import cg16 from "./assets/cagla/foto16.jpeg";
import cg17 from "./assets/cagla/foto17.jpeg";
import cg18 from "./assets/cagla/foto18.jpeg";
import cg19 from "./assets/cagla/foto19.jpeg";
import cg20 from "./assets/cagla/foto20.jpeg";
import cg21 from "./assets/cagla/foto21.jpeg";
import cg22 from "./assets/cagla/foto22.jpeg";
import cg23 from "./assets/cagla/foto23.jpeg";
import cg24 from "./assets/cagla/foto24.jpeg";

import dilaraFrame from "./assets/dilara/polaroid-frame.png";
import dilaraNote from "./assets/dilara/dilara-note.png";
import dSticker1 from "./assets/dilara/sticker1.png";
import dSticker2 from "./assets/dilara/sticker2.png";
import dSticker3 from "./assets/dilara/sticker3.png";
import dSticker4 from "./assets/dilara/sticker4.png";
import dSticker5 from "./assets/dilara/sticker5.png";
import d1 from "./assets/dilara/foto1.jpeg";
import d2 from "./assets/dilara/foto2.jpeg";
import d3 from "./assets/dilara/foto3.jpeg";
import d4 from "./assets/dilara/foto4.jpeg";
import d5 from "./assets/dilara/foto5.jpeg";
import d6 from "./assets/dilara/foto6.jpeg";
import d7 from "./assets/dilara/foto7.jpeg";
import d8 from "./assets/dilara/foto8.jpeg";
import d9 from "./assets/dilara/foto9.jpeg";
import d10 from "./assets/dilara/foto10.jpeg";
import d11 from "./assets/dilara/foto11.jpeg";
import d12 from "./assets/dilara/foto12.jpeg";
import d13 from "./assets/dilara/foto13.jpeg";
import d14 from "./assets/dilara/foto14.jpeg";
import d15 from "./assets/dilara/foto15.jpeg";
import d16 from "./assets/dilara/foto16.jpeg";
import d17 from "./assets/dilara/foto17.jpeg";
import d18 from "./assets/dilara/foto18.jpeg";
import d19 from "./assets/dilara/foto19.jpeg";
import d20 from "./assets/dilara/foto20.jpeg";
import d21 from "./assets/dilara/foto21.jpeg";
import d22 from "./assets/dilara/foto22.jpeg";
import d23 from "./assets/dilara/foto23.jpeg";
import d24 from "./assets/dilara/foto24.jpeg";
import d25 from "./assets/dilara/foto25.jpeg";

import buseFrame from "./assets/buse/polaroid-frame.png";
import buseNote from "./assets/buse/buse-note.png";
import bSticker1 from "./assets/buse/sticker1.png";
import bSticker2 from "./assets/buse/sticker2.png";
import bSticker3 from "./assets/buse/sticker3.png";
import bSticker4 from "./assets/buse/sticker4.png";
import bSticker5 from "./assets/buse/sticker5.png";
import b1 from "./assets/buse/foto1.jpeg";
import b2 from "./assets/buse/foto2.jpeg";
import b3 from "./assets/buse/foto3.jpeg";
import b4 from "./assets/buse/foto4.jpeg";
import b5 from "./assets/buse/foto5.jpeg";
import b6 from "./assets/buse/foto6.jpeg";
import b7 from "./assets/buse/foto7.jpeg";
import b8 from "./assets/buse/foto8.jpeg";
import b9 from "./assets/buse/foto9.jpeg";
import b10 from "./assets/buse/foto10.jpeg";
import b11 from "./assets/buse/foto11.jpeg";
import b12 from "./assets/buse/foto12.jpeg";
import b13 from "./assets/buse/foto13.jpeg";
import b14 from "./assets/buse/foto14.jpeg";

import asliFrame from "./assets/asli/polaroid-frame.png";
import asliNote from "./assets/asli/asli-note.png";
import aSticker1 from "./assets/asli/sticker1.png";
import aSticker2 from "./assets/asli/sticker2.png";
import aSticker3 from "./assets/asli/sticker3.png";
import aSticker4 from "./assets/asli/sticker4.png";
import aSticker5 from "./assets/asli/sticker5.png";
import a1 from "./assets/asli/foto1.jpeg";
import a2 from "./assets/asli/foto2.jpeg";
import a3 from "./assets/asli/foto3.jpeg";
import a4 from "./assets/asli/foto4.jpeg";
import a5 from "./assets/asli/foto5.jpeg";
import a6 from "./assets/asli/foto6.jpeg";
import a7 from "./assets/asli/foto7.jpeg";
import a8 from "./assets/asli/foto8.jpeg";
import a9 from "./assets/asli/foto9.jpeg";
import a10 from "./assets/asli/foto10.jpeg";
import a11 from "./assets/asli/foto11.jpeg";
import a12 from "./assets/asli/foto12.jpeg";
import a13 from "./assets/asli/foto13.jpeg";

import ecrinFrame from "./assets/ecrin/polaroid-frame.png";
import ecrinNote from "./assets/ecrin/ecrin-note.png";
import eSticker1 from "./assets/ecrin/sticker1.png";
import eSticker2 from "./assets/ecrin/sticker2.png";
import eSticker3 from "./assets/ecrin/sticker3.png";
import eSticker4 from "./assets/ecrin/sticker4.png";
import eSticker5 from "./assets/ecrin/sticker5.png";
import e1 from "./assets/ecrin/foto1.jpeg";
import e2 from "./assets/ecrin/foto2.jpeg";
import e3 from "./assets/ecrin/foto3.jpeg";
import e4 from "./assets/ecrin/foto4.jpeg";
import e5 from "./assets/ecrin/foto5.jpeg";
import e6 from "./assets/ecrin/foto6.jpeg";
import e7 from "./assets/ecrin/foto7.jpeg";

import beyzaFrame from "./assets/beyza/polaroid-frame.png";
import beyzaNote from "./assets/beyza/beyza-note.png";
import bzSticker1 from "./assets/beyza/sticker1.png";
import bzSticker2 from "./assets/beyza/sticker2.png";
import bzSticker3 from "./assets/beyza/sticker3.png";
import bzSticker4 from "./assets/beyza/sticker4.png";
import bzSticker5 from "./assets/beyza/sticker5.png";
import bz1 from "./assets/beyza/foto1.jpeg";
import bz2 from "./assets/beyza/foto2.jpeg";
import bz3 from "./assets/beyza/foto3.jpeg";
import bz4 from "./assets/beyza/foto4.jpeg";
import bz5 from "./assets/beyza/foto5.jpeg";
import bz6 from "./assets/beyza/foto6.jpeg";
import bz7 from "./assets/beyza/foto7.jpeg";
import bz8 from "./assets/beyza/foto8.jpeg";
import bz9 from "./assets/beyza/foto9.jpeg";
import bz10 from "./assets/beyza/foto10.jpeg";
import bz11 from "./assets/beyza/foto11.jpeg";
import bz13 from "./assets/beyza/foto13.jpeg";
import bz14 from "./assets/beyza/foto14.jpeg";
import bz15 from "./assets/beyza/foto15.jpeg";
import bz16 from "./assets/beyza/foto16.jpeg";
import bz17 from "./assets/beyza/foto17.jpeg";
import bz18 from "./assets/beyza/foto18.jpeg";
import bz19 from "./assets/beyza/foto19.jpeg";
import bz20 from "./assets/beyza/foto20.jpeg";
import bz21 from "./assets/beyza/foto21.jpeg";
import bz22 from "./assets/beyza/foto22.jpeg";
import bz23 from "./assets/beyza/foto23.jpeg";
import bz24 from "./assets/beyza/foto24.jpeg";
import bz25 from "./assets/beyza/foto25.jpeg";
import bz26 from "./assets/beyza/foto26.jpeg";
import bz27 from "./assets/beyza/foto27.jpeg";

import annenFrame from "./assets/annen/polaroid-frame.png";
import annenNote from "./assets/annen/annen-note.png";
import anSticker1 from "./assets/annen/sticker1.png";
import anSticker2 from "./assets/annen/sticker2.png";
import anSticker3 from "./assets/annen/sticker3.png";
import anSticker4 from "./assets/annen/sticker4.png";
import anSticker5 from "./assets/annen/sticker5.png";
import an1 from "./assets/annen/foto1.jpeg";
import an2 from "./assets/annen/foto2.jpeg";
import an3 from "./assets/annen/foto3.jpeg";
import an4 from "./assets/annen/foto4.jpeg";
import an5 from "./assets/annen/foto5.jpeg";
import an6 from "./assets/annen/foto6.jpeg";
import an7 from "./assets/annen/foto7.jpeg";
import an8 from "./assets/annen/foto8.jpeg";
import an9 from "./assets/annen/foto9.jpeg";
import an10 from "./assets/annen/foto10.jpeg";
import an11 from "./assets/annen/foto11.jpeg";
import an12 from "./assets/annen/foto12.jpeg";
import an13 from "./assets/annen/foto13.jpeg";
import an14 from "./assets/annen/foto14.jpeg";
import an15 from "./assets/annen/foto15.jpeg";
import an16 from "./assets/annen/foto16.jpeg";
import an17 from "./assets/annen/foto17.jpeg";
import an18 from "./assets/annen/foto18.jpeg";
import an19 from "./assets/annen/foto19.jpeg";

import babanFrame from "./assets/baban/polaroid-frame.png";
import babanNote from "./assets/baban/baban-note.png";
import baSticker1 from "./assets/baban/sticker1.png";
import baSticker2 from "./assets/baban/sticker2.png";
import baSticker3 from "./assets/baban/sticker3.png";
import baSticker4 from "./assets/baban/sticker4.png";
import baSticker5 from "./assets/baban/sticker5.png";
import ba1 from "./assets/baban/foto1.jpeg";
import ba2 from "./assets/baban/foto2.jpeg";
import ba3 from "./assets/baban/foto3.jpeg";
import ba4 from "./assets/baban/foto4.jpeg";
import ba5 from "./assets/baban/foto5.jpeg";
import ba6 from "./assets/baban/foto6.jpeg";
import ba7 from "./assets/baban/foto7.jpeg";
import ba8 from "./assets/baban/foto8.jpeg";
import ba9 from "./assets/baban/foto9.jpeg";
import ba10 from "./assets/baban/foto10.jpeg";
import ba11 from "./assets/baban/foto11.jpeg";
import ba12 from "./assets/baban/foto12.jpeg";
import ba13 from "./assets/baban/foto13.jpeg";
import ba14 from "./assets/baban/foto14.jpeg";
import ba15 from "./assets/baban/foto15.jpeg";
import ba16 from "./assets/baban/foto16.jpeg";
import ba17 from "./assets/baban/foto17.jpeg";
import ba18 from "./assets/baban/foto18.jpeg";

function App() {
  const audioRef = useRef(null);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLettersPage, setShowLettersPage] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [openingEnvelope, setOpeningEnvelope] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const [kullaniciAdi, setKullaniciAdi] = useState("");
  const [sifre, setSifre] = useState("");
  const [loginError, setLoginError] = useState("");

  const cagatayPhotos = [
    { img: c1, text: "Burda bakışlarında kayboluyorumm" },
    { img: c2, text: "Best dörtlü everr" },
    { img: c3, text: "Burda bir köpek balığı misali yüzdükten sonraki fotikimizz 😃" },
    { img: c4, text: "" },
    { img: c5, text: "Best hanımla best baldız" },
    { img: c6, text: "Üffff saçlar da yakıyor güzel saçlımm" },
    { img: c7, text: "" },
    { img: c8, text: "İşte geleceğimizden gelen bir fotoğrafımız (senin en sevdiğin fotoğrafımız)" },
    { img: c9, text: "Seninle arabayla dolaşmak da bir harika en sevdiğim ikinci aktivite seninle" },
    { img: c10, text: "Burda benim göbek çıkmasaymış iyiymiş de işte senin güzelliğinden katlanıyorum bu fotoğrafa" },
    { img: c11, text: "Ya biz kırk yıllık motorcu muyuz ya neyizzz" },
    { img: c12, text: "Burda ikinci düğünde dans edişimizden hemen önce maşşallah güzellik abidesi" },
    { img: c13, text: "Gülüşüne kurban olduğummm" },
    { img: c14, text: "Ah ah rahmetli gözlük en güzel anısı 😃" },
    { img: c15, text: "Burda seninle burger yemeye gitmiştik seninle bir şeyler yemek en sevdiğim aktivite" },
    { img: c16, text: "Senin verdiğin huzur hiçbir yerde yok" },
    { img: c17, text: "Jessica işte buralar Burdur 😃" },
    { img: c18, text: "Burda seninle olan geleceğimizin ilk büyük adımını attığımız an (burda seni sahiplenişim 😃)" },
    { img: c19, text: "Bu yüzük sadece sana bu kadar yakışırdı sevgilimm" },
    { img: c20, text: "Burda daha embriyokeneee" },
    { img: c21, text: "Aha mavişim ve ben burdaa" },
    { img: c22, text: "Burda sana trip atmadan hemen önce ohannesdeykenee (ETLİ hamburgerimi denememiştin)" },
    { img: c23, text: "" },
    { img: c24, text: "Motorumuzla biz yine kültürdeyizz" },
    { img: c25, text: "Çiçeğin çiçek tuttuğu nerede görülmüş bide kaşlar yine çatık" },
    { img: c26, text: "Burda bizim ikinci dansımız düğünde normalde üçüncü" },
    { img: c27, text: "Galiba biz burda burdur'a gidiyoruzz" },
    { img: c28, text: "Sırt sırta verdikten sonra yapamayacağımız iş yok hatunn" },
  ];

  const caglaPhotos = [
    { img: cg1, text: "" },
    { img: cg2, text: "" },
    { img: cg3, text: "" },
    { img: cg4, text: "" },
    { img: cg5, text: "yurtta geçirdiğimiz güzel zamanlarrrr hep seninle güzeldii" },
    { img: cg6, text: "fatmanur'un makarnaa aşkııı" },
    { img: cg7, text: "" },
    { img: cg8, text: "" },
    { img: cg9, text: "" },
    { img: cg10, text: "en sevdiğimm cumartesi pazarına indiğimiz yolumuzz ve yaptığımız pazar alışverişimizzz" },
    { img: cg11, text: "" },
    { img: cg12, text: "" },
    { img: cg13, text: "beraber hazırlandığımız günleri özlüyorummmm" },
    { img: cg14, text: "benim ilk kendi fotoğrafımı atmamı sağlayan sosyal medya uzmanımmm" },
    { img: cg15, text: "" },
    { img: cg16, text: "" },
    { img: cg17, text: "" },
    { img: cg18, text: "her zaman gülebildiğimiz zamanlarrr" },
    { img: cg19, text: "gece yürüyüşlerimizzz" },
    { img: cg20, text: "" },
    { img: cg21, text: "topluluğumun en değerli ve en tatlışş üyesiii" },
    { img: cg22, text: "bu fotoğrafımıza çok gülüyorumm ya bu tipler nee" },
    { img: cg23, text: "fatmanurun nasıl çektiğini hala anlayamadığımız photoshop gibi duran fotoğrafımızzz" },
    { img: cg24, text: "bizim kara sevda aşkımızzz şuna bak bizimle poz vermişş" },
  ];

  const dilaraPhotos = [
    { img: d1, text: "yine uzuuuun bir aradan sonraki buluşmamıza defalarca deneyip en random çektiğimiz o harika fotoğrafımız" },
    { img: d2, text: "açıkçası neye bu kadar şaşırdığımızı hatırlamıyorum ğaöwpsjeojdpwm ama kesin çok komiktir" },
    { img: d3, text: "lisedeki biz gibi hissettiren o fotoğraf.." },
    { img: d4, text: "konser arasında bana ‘anlat bakalım’ diye sorduğun o anı unutamam sanırım, ehe" },
    { img: d5, text: "" },
    { img: d6, text: "liseden beri mutlaka çektiğimiz o pozumuz" },
    { img: d7, text: "pantolonumun paçasını çekirdekle doldurmuştunnnn bayılıyorum bu fotoğrafa" },
    { img: d8, text: "beni yalnız bırakmayıp geldiğin için çok mutluydum" },
    { img: d9, text: "benim minik bebişimin muğlaya gidip tatilerde geldiği zamanlar..seni çok özlüyordum" },
    { img: d10, text: "beraber sayılı gidebildiğimiz deniz günlerinden biri..derinlere pek yüzemiyordun ama olsun" },
    { img: d11, text: "bu poz üzerine araştırmalar yapıp dakikalarca çekim yapmıştık🫡hahshshaha çok iyidi ama rüzgardan başımız ağrımıştı sonra" },
    { img: d12, text: "beraber kutladığımız doğum günlerimiiiz bu da öyle bir günden çok tatlı bir andı" },
    { img: d13, text: "buçuk kalp!!!" },
    { img: d14, text: "bu fotoğrafı çekerken aşırı eğlendiğimizi ve her şeye güldüğümüzü hatırlıyorum,çook güzeldi" },
    { img: d15, text: "SANIRIM SONSUZA KADAR FAVORİ FOTOĞRAFIM BU OLACAK" },
    { img: d16, text: "her hareketi ikonik olan o muhteşem insanla sıra arkadaşı idim. teşekkürler." },
    { img: d17, text: "lise yıllarını genel olarak özetleyen o harika şaheser bunu fotoğrafladığım için çok şanslıyım" },
    { img: d18, text: "aramıza uzun mesafeler görüşmediğimiz uzun zamanlar da girse arkadaşlığımız, bağımız hep böyle güçlüydü hep de öyle kalsın.." },
    { img: d19, text: "bahçedeki ağaçtan sanırım incir toplamıştık ve kollarımız kaşınmıştı heheh çok tatlıydık" },
    { img: d20, text: "liseli iki çılgın😜 kız" },
    { img: d21, text: "yanına gelmiştik Beyza’yla beraber..neredeyse tüm günümüz yollarda geçmişti ama çok güzeldiii" },
    { img: d22, text: "doğum günümüzü kutlamak için buluşmuştukkk tabii yine uzuuun bir aradan sonra" },
    { img: d23, text: "bodruma gitmek için verdiğimiz bilet ücretine sinirlenmiştik ve cimere yazmaya karar vermiştik🫡" },
    { img: d24, text: "sabahın beşine kadar valo oyanyıp acıktığımız için kalan çiğ köfteyi yemiştik üwöwpsmwpsmw çok mutlu olduğum bi andı" },
    { img: d25, text: "" },
  ];

  const busePhotos = [
    { img: b1, text: "Birlikte kutladığımız doğum günlerini saymakla bitirememek ne büyük lüks" },
    { img: b2, text: "Hayat biz yan yanayken aynı deniz ve mavi gibi hissettiriyor" },
    { img: b3, text: "Konser hatırasııı" },
    { img: b4, text: "Ay bir de ikimizi tek çekin yaaa" },
    { img: b5, text: "Kan bağlı değil kalp bağı.Kız kardeşimin yokluğunu bana hiç hissettirmediniz benim güzel çiçeklerim" },
    { img: b6, text: "Birazcık büyümüşüz sanki" },
    { img: b7, text: "Resmen paylaşacak hiç fotoğrafımız yok bir fotoğraf çekinelim" },
    { img: b8, text: "Sanki bu fotoğrafın üzerinden 12 yıl geçmemiş gibi" },
    { img: b9, text: "Hep böyle yan yana olalım" },
    { img: b10, text: "Yakın arkadaşların gerçekten hiç fotoğrafı olmazmış bu da nadir fotoğraflarımızdan" },
    { img: b11, text: "0.5 den bakınca daha da genç görünüyoruz sanki" },
    { img: b12, text: "RÖNESANS" },
    { img: b13, text: "Bugün bayram erken kalkın çocuklarrr" },
    { img: b14, text: "Enn güzel anılarımız birlikte" },
  ];

  const asliPhotos = [
    { img: a1, text: "Onu çok özlediğim için Bursa’dan Muğla’ya yanına gidip bir gece kaldığım anlardan" },
    { img: a2, text: "Yaz olduğu için buzlu içeceklerimizi alıp günlük dedikodunun dibine vurduğumuz sıralara anı bırakmışız" },
    { img: a3, text: "" },
    { img: a4, text: "Ayna pozumuz 😍🥹" },
    { img: a5, text: "" },
    { img: a6, text: "Eve geçerken ışığa bayılıp bir de burada fotoğrafımız olsun istedik" },
    { img: a7, text: "Koza Hana bıraktığımız bir anı süt helvasını yemeden birkaç saniye önce" },
    { img: a8, text: "Gün menüsüne yansıyan görüntülerimiz yemekten ziyade sarmayı aşkla yediğini unutamıyorum 🤤🤤" },
    { img: a9, text: "" },
    { img: a10, text: "Gölyazı teşekkürler iki saniye rüzgarını durdurmadığın için elimizdeki en iyi fotoğraf (tabi burada rüzgar olduğu için Fatoş’un saçlarının kötü çıkma sebebi benim arkadaşlar) teşekkürler 😅🤦🏻‍♀️🤭" },
    { img: a11, text: "Tabi ki ablamızın İskender’i kendisinin yapmış olduğu o gurur pozu 😅😅🤷🏻‍♀️" },
    { img: a12, text: "Yemek üstüne çayımız en sevdiğim esnaf lokantası (Fatoş çayını bitirmedi) 🥲" },
    { img: a13, text: "Burada onu evde bırakıp ekmek almaya gidiyorum dediğim an geldiğimde o mühteşem tepkisiyle şaşırması beni de mutlu etti tabi ki 🥰🥰🥰🥰" },
  ];

  const ecrinPhotos = [
    { img: e1, text: "Ellerimde çiçekler kapında sırılsıklam görürsen bir gün şaşırmaaaa🤭🤭" },
    { img: e2, text: "Bu fotoğrafın varlığını bile unuttuğuna eminim görünce çok şaşıracaksın ben çok şaşırmıştım çünkü ortaokuş dönemlerimizden tatlı bi anı tabi sen o zamanlar murat boz fanıydın dağa taşa murat boz yazıyordun 🤣💖" },
    { img: e3, text: "Hayvanat bahçesinde gezi zamanından sanki bir manken edasıyla poz vermişiz 🤭🤍" },
    { img: e4, text: "Buna söyleyecek söz bulamıyorum senin naifliğin ve benim memnuniyetsizliğim nasıl da yansımış yüzümüze🥰" },
    { img: e5, text: "İlk 23 nisan gösterimizz nasıl da minik ve neşe doluyuzzzz🥹🥹" },
    { img: e6, text: "Biraz askerlik fotoğrafına benzese de o günlerden belliymiş hiç ayrılmayacağımız❤️❤️ (enes ne alaka onu hala sorguluyorum ahhajshahaja)" },
    { img: e7, text: "Hayatımda iyiki dediğim anlardan birisiiii💖🙏🏼" },
  ];

  const beyzaPhotos = [
    { img: bz1, text: "beni çöpten aldığınız için beni cimcikliyorsun belli ki yardım çığlıkları atmaya çalışmışım!!" },
    { img: bz2, text: "ikimizin farklı tarzları yansıtmasını seviyorum halbuki bir zamanlar sana çok benziyorum diye kızardın." },
    { img: bz3, text: "senden uzun olmak çok güzel çünkü tüm kafana sarılıp seni zorla öpebiliyorum :)" },
    { img: bz4, text: "bizi neden benzettiklerini anladığım İLK an." },
    { img: bz5, text: "aslında seni öpmemi sevmiyorsun ama şımarmışsın hayırdır sen de bana bayılıyorsun :p" },
    { img: bz6, text: "sen, ben ve akdenizimmm." },
    { img: bz7, text: "ikimiz de cingen gibiyiz kb ama anı :(" },
    { img: bz8, text: "benden uzun olduğun son günler." },
    { img: bz9, text: "bazen keşke hep küçük kalsaydık ve ufak dünyamızda oyunlar oynamaya devam etseydik diye düşünüyorum." },
    { img: bz10, text: "beni bu zamanlar her nasıl seviyorsan şimdi de ben seni öyle seviyorum. küçük bebeğimmişsin gibi hissediyorum ve seni her şeyden korumak istiyorum." },
    { img: bz11, text: "" },
    { img: bz13, text: "seninle büyümek müthiş güzel." },
    { img: bz14, text: "hahahsshsa çok gülüyorumm SANA." },
    { img: bz15, text: "askımla albüm kapağı diye biz." },
    { img: bz16, text: "gülümsemişsin ağlıyorum..." },
    { img: bz17, text: "muğla'ya gelmiştik ve seni orada bırakıp antalya'ya dönmek benim için zor olmuştu. çünkü biliyorsun seni özlemem 2 milisaniye sürüyor." },
    { img: bz18, text: "burada da benziyoruz hee." },
    { img: bz19, text: "kafana sarılmaktan kastım buydu :)" },
    { img: bz20, text: "küçücüksün seni her şeyden korumak isdiyorum 1tanem." },
    { img: bz21, text: "köfteciye gitmiştik ve sen et yemediğin için yemek söylemiştin. pilavını beğenmemiştin çok üzülmüştüm :(" },
    { img: bz22, text: "benim askk bebeğim." },
    { img: bz23, text: "kızz masallahh bizee ;)" },
    { img: bz24, text: "bu fotoğrafımızı çokk sevdim." },
    { img: bz25, text: "İLK KONSERİMİZİN THE AWAY DAYS OLMASI BENİ MÜTHİŞ MUTLU EDİYOR." },
    { img: bz26, text: "alık balık seni." },
    { img: bz27, text: "en kötü günümüzde bile gülelim." },
  ];

  const annenPhotos = [
    { img: an1, text: "" },
    { img: an2, text: "" },
    { img: an3, text: "" },
    { img: an4, text: "" },
    { img: an5, text: "" },
    { img: an6, text: "" },
    { img: an7, text: "" },
    { img: an8, text: "" },
    { img: an9, text: "" },
    { img: an10, text: "" },
    { img: an11, text: "" },
    { img: an12, text: "" },
    { img: an13, text: "" },
    { img: an14, text: "" },
    { img: an15, text: "" },
    { img: an16, text: "" },
    { img: an17, text: "" },
    { img: an18, text: "" },
    { img: an19, text: "" },
  ];

  const babanPhotos = [
    { img: ba1, text: "" },
    { img: ba2, text: "" },
    { img: ba3, text: "" },
    { img: ba4, text: "" },
    { img: ba5, text: "" },
    { img: ba6, text: "" },
    { img: ba7, text: "" },
    { img: ba8, text: "" },
    { img: ba9, text: "" },
    { img: ba10, text: "" },
    { img: ba11, text: "" },
    { img: ba12, text: "" },
    { img: ba13, text: "" },
    { img: ba14, text: "" },
    { img: ba15, text: "" },
    { img: ba16, text: "" },
    { img: ba17, text: "" },
    { img: ba18, text: "" },
  ];

  

  const personData = {
  "çağatay": {
    title: "çağatay",
    note: cagatayNote,
    stickers: [
      sticker1,
      sticker2,
      sticker3,
      sticker4,
      sticker5,
      sticker6,
      sticker7,
      sticker8,
      sticker9,
    ],
    photos: cagatayPhotos,
    frame: cagatayPolaroidFrame,
  },

  "dilara": {
    title: "dilara",
    note: dilaraNote,
    stickers: [
    dSticker1,
    dSticker2,
    dSticker3,
    dSticker4,
    dSticker5,
  ],
    photos: dilaraPhotos,
    frame: dilaraFrame,
  },

  "çağla": {
    title: "çağla",
    note: caglaNote,
    stickers: [
    cgSticker1,
    cgSticker2,
    cgSticker3,
    cgSticker4,
    cgSticker5,
  ],
    photos: caglaPhotos,
    frame: caglaFrame,
  },

  "buse": {
    title: "buse",
    note: buseNote,
    stickers: [
    bSticker1,
    bSticker2,
    bSticker3,
    bSticker4,
    bSticker5,
  ],
    photos: busePhotos,
    frame: buseFrame,
  },

  "aslı": {
    title: "aslı",
    note: asliNote,
    stickers: [
    aSticker1,
    aSticker2,
    aSticker3,
    aSticker4,
    aSticker5,
  ],
    photos: asliPhotos,
    frame: asliFrame,
  },

  "ecrin": {
    title: "ecrin",
    note: ecrinNote,
    stickers: [
    eSticker1,
    eSticker2,
    eSticker3,
    eSticker4,
    eSticker5,
  ],
    photos: ecrinPhotos,
    frame: ecrinFrame,
  },

  "beyza": {
    title: "beyza",
    note: beyzaNote,
    stickers: [
    bzSticker1,
    bzSticker2,
    bzSticker3,
    bzSticker4,
    bzSticker5,
  ],
    photos: beyzaPhotos,
    frame: beyzaFrame,
  },

  "annen": {
    title: "annen",
    note: annenNote,
    stickers: [
    anSticker1,
    anSticker2,
    anSticker3,
    anSticker4,
    anSticker5,
  ],
    photos: annenPhotos,
    frame: annenFrame,
  },

  "baban": {
    title: "baban",
    note: babanNote,
    stickers: [
    baSticker1,
    baSticker2,
    baSticker3,
    baSticker4,
    baSticker5,
  ],
    photos: babanPhotos,
    frame: babanFrame,
  },
};


  const getThemeClass = () => {
    if (selectedPerson === "çağatay") return "cagatay-theme";
    if (selectedPerson === "çağla") return "cagla-theme";
    if (selectedPerson === "dilara") return "dilara-theme";
    if (selectedPerson === "buse") return "buse-theme";
    if (selectedPerson === "aslı") return "asli-theme";
    if (selectedPerson === "ecrin") return "ecrin-theme";
    if (selectedPerson === "beyza") return "beyza-theme";
    if (selectedPerson === "annen") return "annen-theme";
    if (selectedPerson === "baban") return "baban-theme";
    return "";
  };

  const getPhotoClass = () => {
    if (selectedPerson === "çağatay") return "cagatay-photo";
    if (selectedPerson === "çağla") return "cagla-photo";
    if (selectedPerson === "dilara") return "dilara-photo";
    if (selectedPerson === "buse") return "buse-photo";
    if (selectedPerson === "aslı") return "asli-photo";
    if (selectedPerson === "ecrin") return "ecrin-photo";
    if (selectedPerson === "beyza") return "beyza-photo";
    if (selectedPerson === "annen") return "annen-photo";
    if (selectedPerson === "baban") return "baban-photo";
    return "";
  };

  const handleEnvelopeClick = (person) => {
    setOpeningEnvelope(person);

    setTimeout(() => {
      setSelectedPerson(person);
      setOpeningEnvelope(null);
    }, 650);
  };

  const handlePlayMusic = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");

    try {
      const response = await fetch("https://beyzaozcan-001-site1.site4future.com/api/Auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          KullaniciAdi: kullaniciAdi,
          Sifre: sifre,
        }),
      });

      if (!response.ok) {
        setLoginError("Kullanıcı adı veya şifre hatalı.");
        return;
      }

      setIsLoggedIn(true);
    } catch (error) {
      setLoginError("Sunucuya bağlanılamadı.");
    }
  };

  if (!isLoggedIn) {
    return (
      <section className="login-page">
        <div className="login-card">
          <h1>little tulip garden</h1>
          <p>bu küçük bahçeye girmek için bilgileri yaz.</p>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="kullanıcı adı"
              value={kullaniciAdi}
              onChange={(e) => setKullaniciAdi(e.target.value)}
            />

            <input
              type="password"
              placeholder="şifre"
              value={sifre}
              onChange={(e) => setSifre(e.target.value)}
            />

            {loginError && <span className="login-error">{loginError}</span>}

            <button type="submit">bahçeye gir</button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <>
      <audio ref={audioRef} loop>
        <source src={music} type="audio/mp3" />
      </audio>

      {selectedPerson ? (
        <section className={`memory-page ${getThemeClass()}`}>
          <button onClick={() => setSelectedPerson(null)}>← bahçeye dön</button>

          <h2>{personData[selectedPerson]?.title || selectedPerson}</h2>

          {personData[selectedPerson]?.note ? (
            <div className="memory-note-wrap">
              <img
                src={personData[selectedPerson].note}
                className="memory-note"
                alt=""
              />
            </div>
          ) : (
            <p>
              {personData[selectedPerson]?.description ||
                "Bu zarfın içinden çıkan küçük anılar burada birikecek."}
            </p>
          )}
          
          {personData[selectedPerson]?.stickers?.map((sticker, i) => (
            <img
              key={i}
              src={sticker}
              className={`note-sticker s${i + 1}`}
              alt=""
            />
          ))}

          <div className="memory-gallery">
            {personData[selectedPerson] ? (
              personData[selectedPerson].photos.map((item, index) => (
                <div
                  className="memory-polaroid"
                  key={index}
                  onClick={() => setSelectedPhoto(item)}
                >
                  <div className="photo-wrap">
                    <img
                      src={item.img}
                      className={`memory-real-photo ${getPhotoClass()}`}
                      alt=""
                    />

                    <img
                      src={personData[selectedPerson].frame}
                      className="polaroid-frame"
                      alt=""
                    />

                    {item.text && (
                      <div className="photo-hover-text">
                        {item.text}
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="memory-photo-placeholder">
                Bu kişi için fotoğraflar sonra eklenecek
              </div>
            )}
          </div>
        </section>
      ) : !showLettersPage ? (
        <section className="hero">
          <img src={kelebek} className="sticker butterfly" alt="" />
          <img src={lale} className="sticker tulip" alt="" />
          <img src={yildiz} className="sticker star" alt="" />
          <img src={kurdele} className="sticker ribbon" alt="" />
          <img src={pati} className="sticker paw" alt="" />
          <img src={cd} className="sticker disc" alt="" />
          <img src={kedi} className="sticker cat" alt="" />
          <img src={mum} className="sticker candle" alt="" />
          <img src={cicek} className="sticker flower" alt="" />
          <img src={suluk} className="sticker bouquet" alt="" />
          <img src={ay} className="sticker moon" alt="" />
          <img src={seker} className="sticker bunny" alt="" />
          <img src={sailor} className="sticker charm" alt="" />

          <div className="hero-left">
            <h1>for my little tulip</h1>
            <p>
              sanatın kıldığın bu yaşamında, yeni bir versiyonunu bestelemen
              adına.
            </p>

            <div className="hero-actions">
              <button onClick={() => setShowLettersPage(true)}>
                anılara başla
              </button>

              <div className="music-pill" onClick={handlePlayMusic}>
                <img src={musicrecord} className="music-record" alt="" />
                <span>müziği başlat</span>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="photo-frame">
              <img src={ablaFoto} alt="Ablam" />
            </div>
          </div>
        </section>
      ) : (
        <section className="letters-page">
          <div
            className="letters-bg"
            style={{ backgroundImage: `url(${tulipBg})` }}
          ></div>

          <div className="letters-wrap">
            <h2>your garden ♡</h2>

            <div className="envelope-grid">
              <div
                className={`envelope-card ${
                  openingEnvelope === "annen" ? "opening" : ""
                }`}
                onClick={() => handleEnvelopeClick("annen")}
              >
                <img src={annen} alt="" />
              </div>

              <div
                className={`envelope-card ${
                  openingEnvelope === "aslı" ? "opening" : ""
                }`}
                onClick={() => handleEnvelopeClick("aslı")}
              >
                <img src={asli} alt="" />
              </div>

              <div
                className={`envelope-card ${
                  openingEnvelope === "baban" ? "opening" : ""
                }`}
                onClick={() => handleEnvelopeClick("baban")}
              >
                <img src={baban} alt="" />
              </div>

              <div
                className={`envelope-card ${
                  openingEnvelope === "beyza" ? "opening" : ""
                }`}
                onClick={() => handleEnvelopeClick("beyza")}
              >
                <img src={beyza} alt="" />
              </div>

              <div
                className={`envelope-card ${
                  openingEnvelope === "buse" ? "opening" : ""
                }`}
                onClick={() => handleEnvelopeClick("buse")}
              >
                <img src={buse} alt="" />
              </div>

              <div
                className={`envelope-card ${
                  openingEnvelope === "çağatay" ? "opening" : ""
                }`}
                onClick={() => handleEnvelopeClick("çağatay")}
              >
                <img src={cagatay} alt="" />
              </div>

              <div
                className={`envelope-card ${
                  openingEnvelope === "çağla" ? "opening" : ""
                }`}
                onClick={() => handleEnvelopeClick("çağla")}
              >
                <img src={cagla} alt="" />
              </div>

              <div
                className={`envelope-card ${
                  openingEnvelope === "dilara" ? "opening" : ""
                }`}
                onClick={() => handleEnvelopeClick("dilara")}
              >
                <img src={dilara} alt="" />
              </div>

              <div
                className={`envelope-card ${
                  openingEnvelope === "ecrin" ? "opening" : ""
                }`}
                onClick={() => handleEnvelopeClick("ecrin")}
              >
                <img src={ecrin} alt="" />
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default App;