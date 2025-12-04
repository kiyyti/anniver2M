onload = () => {
    document.body.classList.remove("container");
  };

  const wrapper = document.querySelector(".wrapper");
  const openBtn = document.getElementById("openBtn");
  const closeBtn = document.getElementById("closeBtn");
  
  openBtn.addEventListener("click", () => {
      wrapper.classList.add("open");
      openBtn.style.display = "none";
      closeBtn.style.display = "inline-block";
  });
  
  closeBtn.addEventListener("click", () => {
      wrapper.classList.remove("open");
      closeBtn.style.display = "none";
      openBtn.style.display = "inline-block";
  });

  
  // ========== Create Falling Hearts Function ==========

// ฟังก์ชันสำหรับสร้างหัวใจ 1 ดวง
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // สุ่มตำแหน่งเริ่มต้นในแนวนอน
    heart.style.left = Math.random() * 100 + 'vw';
    
    // สุ่มความเร็วในการตก (โดยการปรับระยะเวลา animation)
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's'; // สุ่มเวลาจาก 5 ถึง 10 วินาที

    // สุ่มขนาดของหัวใจ
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem'; // สุ่มขนาดจาก 1rem ถึง 2.5rem
    
    // สุ่มความโปร่งใส
    heart.style.opacity = Math.random();

    // ตัวอักษรหัวใจ
    heart.innerHTML = '❤️'; 
    
    document.body.appendChild(heart);
    
    // ลบหัวใจออกจาก DOM หลังจากที่ร่วงหล่นเสร็จแล้ว เพื่อไม่ให้เว็บช้าลง
    setTimeout(() => {
        heart.remove();
    }, 10000); // 10,000 มิลลิวินาที = 10 วินาที (ควรเท่ากับเวลาแอนิเมชันสูงสุด)
}

// สร้างหัวใจทุกๆ 300 มิลลิวินาที (ประมาณ 3 ดวงต่อวินาที)
setInterval(createHeart, 300);
