
$(function() {
  
  /*メニューを開閉 */
  $(".pc-menu-btn, .header-sp-menu, .close-btn").on("click", () => {
    $("nav").toggleClass("active");
  });

 

  /*メニューリンクをクリックしたらメニューを閉じる*/
  $("a[href^='#'], a[href^='https']").on("click", (e)=>{ 
    $("nav").removeClass("active");

  //押したリンクのセクションまでスクロールする
    let href = $(e.currentTarget).attr("href");
    let target = $(href == "#" || href == "" ? "html" : href);
    let position =target.offset().top;
    $("html, body").animate({scrollTop: position}, 400, "swing");
    return false;
   });
 
  /*メインビジュアルのスライダー設定 */
  const swiper = new Swiper('.swiper', {
    loop: true,
    autoplay: {
      delay: 0,
    },
    speed: 6000,
    allowTouchMove: false,
    slidesPerView: 1,
    spaceBetween: 30,
    breakpoints: {
      500: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 4,
      }
    }
  });
  
  /*Q&Aのアコーディオンメニューにアニメーションを追加*/
  const details = $(".details");
  const question = $(".question");
  const answer = $(".answer");
  const speed = 300;

  question.each((_, el)=>{  
    $(el).on("click", (e) => {
      e.preventDefault();
      if($(el).closest(details).attr("open")) {
        $(el).next(answer).slideUp(speed, ()=> {
          $(el).closest(details).removeAttr("open");
          $(el).show();
        });
      }else{
        $(el).closest(details).attr("open", "true");
        $(el).next(answer).hide().slideDown(speed);
      }
    });

  });
 

  
  /*メインビジュアルより下にスクロールすると戻るボタンを表示する*/
  let returnBtn_show = () => {
    if($(window).scrollTop() > 600) {
      $(".return-btn").addClass("show");
    }else {
      $(".return-btn").removeClass("show");
    }
  }

  returnBtn_show();

  $(window).on("scroll", () => {
    returnBtn_show();
  });

  /* contactの希望日を今日から3日後以降のみ選べるようにする */
  const date = new Date();
  const preferredDate = $(".preferred-date");

  date.setDate(date.getDate() + 3);
  const minDate = date.toISOString().split('T')[0];
  preferredDate.attr("min", minDate);
 
  date.setDate(date.getDate() + 60);
  const maxDate = date.toISOString().split('T')[0];
  preferredDate.attr("max", maxDate);
  
  /*contactの生年月日のopitonを追加*/
  const year = $(".year");
  const month = $(".month");
  const day = $(".day");

  let thisYear = date.getFullYear();

  for(let i = 1930; i <= thisYear; i++) {
    year.append($("<option>").html(i).val(i));
  }

  for(let i = 1; i <= 12; i++) {
    month.append($("<option>").html(i).val(i));
  }

  for(let i = 1; i <= 31; i++) {
    day.append($("<option>").html(i).val(i));
  }
/*contactの郵便番号を入力し「住所自動入力」ボタンを押すと住所を自動入力させる*/
$(".zip1").jpostal({
  click: ".zip-btn",
  postcode : [
    ".zip1",
    ".zip2"
  ],
  address: {
    ".pref":"%3",
    ".address1":"%4",
    ".address2":"%5"
  }
});

/*戻るボタンでページのトップに戻る*/
   $(".return-btn").on("click", () => {
    $("html, body").animate({
      scrollTop: 0
    }, 300);
   });

   /*SP時にフッターのアコーディオンメニューを閉じておく*/
   $(window).on("resize load", () => {
     if(window.matchMedia("(max-width: 768px)").matches) {
        $(".footer-link").hide();
      }else if(window.matchMedia("(min-width: 769px)").matches){
        $(".footer-link").show();
      }
    });
    
  /*フッターのアコーディオンメニュー開閉*/
  $(".link-title").on("click", (e) => {
    if(window.matchMedia("(max-width: 768px)").matches) {
      $(e.currentTarget).next().slideToggle(400);
    }else {
      return false;
    }
  });

  /*ローディング画面を非表示にする*/
  $(window).on("load", () => {
    const loadingScreen = $(".loading");
    //3秒後にローディング画面を非表示にする
    setTimeout(() => {
        loadingScreen.addClass("loaded");
    }, 3000);
  });

  //お問い合わせフォームのバリデーション
  const time = $('.lesson-time');
  const course = $('input[name="course"]');
  const name1 = $(".name1");
  const name2 = $(".name2");
  const birthDay = $(".year, .month, .day");
  const job = $(".job");
  const email = $(".email");
  const tel = $(".tel1, .tel2, .tel3");
  const tel1 = $(".tel1");
  const tel2 = $(".tel2");
  const tel3 = $(".tel3");
  const zipBtn = $(".zip-btn");
  const zip = $(".zip1, .zip2");
  const zip1 = $(".zip1");
  const zip2 = $(".zip2");
  const pref = $(".pref");
  const address1 = $(".address1");
  const address2 = $(".address2");

  $(".contact-form").on("submit",(e) => {
    $(".error-message").remove();
    $("input, select").removeClass('error');

    const validateRequired = (element, errorMessage, e) => {
      if(element.val() === "") {
        showError(element, errorMessage, e);
      }
    }

    const showError = (element, errorMessage, e, isCourse = false) => {
        e.preventDefault();
        if(!isCourse) {
          element.addClass("error");
        }
        element.closest("dd").append('<p class="error-message">' + errorMessage + '</p>');
    }

    // validateRequired(preferredDate, "希望日を選択してください。", e);
    validateRequired(time, "希望時間帯を選択してください。", e);
    validateRequired(name1, "お名前(漢字)を入力してください。", e);
    validateRequired(name2, "お名前(フリガナ)を入力してください。", e);
    validateRequired(job, "学年・ご職業を選択してください。", e);
    validateRequired(pref, "都道府県を選択してください。", e);
    validateRequired(address1, "市町村区を入力してください。", e);
    validateRequired(address2, "町域・番地を入力してください。", e);
  
  
    
    const selectedDate = new Date(preferredDate.val())
    const selectedDay = selectedDate.getDay();
    const holiday = JapaneseHolidays.isHoliday(selectedDate);
    const monthDay = preferredDate.val().slice(5);
    const newYearHoliday = ["12-29", "12-30", "12-31", "01-01", "01-02", "01-03", "01-04"];
    
    if(preferredDate.val() === "") {
      showError(preferredDate, "希望日を選択してください。", e);
    }else if(selectedDay === 0 || holiday !== undefined || newYearHoliday.includes(monthDay) ) {
       showError(preferredDate, "日曜日、祝日、年末年始は選択できません。", e);
    }

    const courseChecked = $('input[name="course"]:checked');
    
    if(courseChecked.length === 0) {
      showError(course, "希望コースを選択してください。", e, true);
    }else if(courseChecked.length > 2){
      showError(course, "希望コースは3つ以上選択できません。", e, true);
    }else if(courseChecked.length === 2 && courseChecked.last().val() !== 'online') {
      showError(course, "「オンラインコースを希望」を選択してください。", e, true);
    }
    
    if(year.val() ==="" || month.val() === "" || day.val() === "") {
      showError(birthDay, "生年月日を選択してください。", e);
    }

    if(email.val() === "") {
      showError(email, "メールアドレスを入力してください。", e);
    }else if(!email.val().match(/^[A-Za-z0-9][A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)) {
      showError(email, "正しいメールアドレスを入力してください。", e);
    }

    if(tel1.val() === "" || tel2.val() === "" || tel3.val() === "") {
      showError(tel, "電話番号を入力してください。", e);
    }else if(!tel1.val().match(/^\d{2,5}$/) || !tel2.val().match(/^\d{2,5}$/) || !tel3.val().match(/^\d{3,4}$/)) {
      showError(tel, "正しい電話番号を入力してください。", e);
    }

    if(zip1.val() === "" || zip2.val() === "") {
      showError(zip, "郵便番号を入力してください。", e);
    }else if(!zip1.val().match(/^\d{3}$/) || !zip2.val().match(/^\d{4}$/)) {
      showError(zip, "正しい郵便番号を入力してください。", e);
    }
    
  });
  
  /*入力・変更するとエラーを非表示にする*/ 
  const removeError = (element, isCourse = false) => {
      if(isCourse) {
          element.on("change", () => {
          element.closest("dd").find(".error-message").remove();
        });
      }else {  
          element.on("input change", () => {
          element.removeClass("error");
          element.closest("dd").find(".error-message").remove();
        });
      }
  }
  
  removeError(preferredDate);
  removeError(time);
  removeError(name1);
  removeError(name2);
  removeError(birthDay);
  removeError(job);
  removeError(email);
  removeError(tel);
  removeError(zip);
  removeError(pref);
  removeError(address1);
  removeError(address2);
  removeError(course, true);


  
  //住所自動入力ボタンを押した後に都道府県,市町村区,のエラーを非表示にする
  zipBtn.on("click", () => {
    setTimeout(() => {
      [pref, address1, address2].forEach((element) => {
        if(element.val() !== "") {
          element.removeClass("error");
          element.closest("dd").find(".error-message").remove();
        }
      });
    }, 400);
  });
});

 
