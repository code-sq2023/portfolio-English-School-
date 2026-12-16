
$(function() {
  
   /*ローディング画面を非表示にする*/
  const loading = () => {
    const loadingScreen = $(".loading");
    //3秒後にローディング画面を非表示にする
    setTimeout(() => {
        loadingScreen.addClass("loaded");
    }, 2400);
  };

  loading();

  /*メニューを開閉 */
  $(".pc-menu-button, .header-sp-menu, .close-button").on("click", () => {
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
  
  /* 無料体験レッスン申し込みフォームの希望日の設定
  ・今日から3日後以降1ヶ月先まで選択可にする
  ・日曜日、祝日、年末年始は選択不可にする
  */
  const newYearHoliday = ["12-29", "12-30", "12-31", "01-01", "01-02", "01-03", "01-04", "01-05", "01-06"];
  const targetTime = ["17-18", "18-19", "19-20", "20-21"]; 
  $(".preferred-date").datepicker({
    dateFormat: "yy年mm月dd日",
    dayNamesMin: ["日", "月", "火", "水", "木", "金", "土"],
    monthNames: [
        "1月", "2月", "3月", "4月",
        "5月", "6月", "7月", "8月",
        "9月", "10月", "11月", "12月"
    ],
    firstDay: 0,
    minDate: 3,     
    maxDate: "+1m",
    beforeShowDay: (date) => {
      const m = ("0" + (date.getMonth() + 1)).slice(-2);
      const d = ("0" + date.getDate()).slice(-2);

      const monthDay = m + "-" + d;

      const isJapaneseHoliday = JapaneseHolidays.isHoliday(date);
      const isNewYearHoliday = newYearHoliday.includes(monthDay); 
      const isSunday = date.getDay() === 0; 
      if(isJapaneseHoliday || isNewYearHoliday || isSunday) {
        return [false, "", "日曜日、祝日、年末年始は選択できません。"]
      }

      const selectedLessonTime = $(".lesson-time").val();
      if(selectedLessonTime) {
        const isSaturday = date.getDay() === 6;
        if(targetTime.includes(selectedLessonTime) && isSaturday) {
          return [false, "", "希望時間帯に17時以降を選択すると土曜日は選択できません。"]
            
        };
      }
      return [true, "", ""];
    },
    /* 「希望日」に「土曜日」を選択した場合は希望時間帯の17時以降を表示しないようにする*/
    onSelect: () => {
      const selectedDate = $(".preferred-date").datepicker("getDate");
      if(!selectedDate) return;   
      $(".preferred-date").trigger("change");
      const selectedDay = selectedDate.getDay();
  
      $(".lesson-time option").each((_, option) => {
        if(targetTime.includes($(option).val())) {
          $(option).prop("disabled", selectedDay === 6);
        }
      });
    }
});

/*コースをチェックしたらオンラインを除いて最後にチェックしたコースを取得*/
let lastChecked = '';
$(".free-trial-course").on(("change"), (e) => {
  if($(e.currentTarget).prop("checked") && $(e.currentTarget).val() !== "online") {
    lastChecked = $(e.currentTarget).val();
  }
});

/* 学年・ご職業を選択すると選べるコースを絞る */
$(".job").on("change", () => {

  $(".free-trial-course").prop("disabled", false);
  const checkedCourse = $(".free-trial-course:checked").toArray().map((e) => e.value);
  const selectedJob = $(".job").val();

  if(selectedJob === "") {
    $(".free-trial-course:checked").prop("checked", false);
    lastChecked = "";
  }else if(selectedJob === "infant") {
    $(".free-trial-course:checked").not("[value='infant'], [value='online']").prop("checked", false);
    $(".free-trial-course").not("[value='infant'], [value='online']").prop("disabled", true);
  }else if(selectedJob === 'elementary') {
    $(".free-trial-course:checked").not("[value='elementary'], [value='online']").prop("checked", false);
    $(".free-trial-course").not("[value='elementary'], [value='online']").prop("disabled", true);
  }else if(selectedJob === 'middle') {
    $(".free-trial-course:checked").not("[value='middle'], [value='online']").prop("checked", false);
    $(".free-trial-course").not("[value='middle'], [value='online']").prop("disabled", true);
  }else if(selectedJob === 'high') {
    $(".free-trial-course:checked").not("[value='high'], [value='online']").prop("checked", false);
    $(".free-trial-course").not("[value='high'], [value='online']").prop("disabled", true);
  }else if(selectedJob === 'junior' || selectedJob === 'college' || selectedJob === 'technical' || selectedJob === "professional" || selectedJob === "others") {
      $(".free-trial-course").not("[value='daily'], [value='business'], [value='online']").prop("disabled", true);
    if(checkedCourse.includes("daily") && !checkedCourse.includes("business") ) {        
      $(".free-trial-course:checked").not("[value='daily'], [value='online']").prop("checked", false); 
    }else if(!checkedCourse.includes("daily") && checkedCourse.includes("business")) {    
      $(".free-trial-course:checked").not("[value='business'], [value='online']").prop("checked", false); 
    }else if(checkedCourse.includes("daily") &&  checkedCourse.includes("business")) { 
    $(".free-trial-course:checked").not(`[value='${lastChecked}'], [value='online']`).prop("checked", false);
      
    }else {
       $(".free-trial-course:checked").not("[value='online']").prop("checked", false);
    }
  }
});

/* 希望時間帯を決定または変更するとカレンダーを再描画する*/
$(".lesson-time").on("change", () => {
  $(".preferred-date").datepicker("refresh");
})
  
/*資料請求の申し込みフォームの郵便番号を入力し「住所自動入力」ボタンを押すと住所を自動入力させる*/
$(".zip1").jpostal({
  click: ".zip-button",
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



  //フォームやセレクタに入力されているかのバリデーション
  const validatedInput = (element, errorMessage) => {
    if(element.val() === null || !element.val().trim()) {
      showError(element, errorMessage);
      return false;
    }
    return true;
  }

  //名前（フリガナ）のバリデーション
  const validatedFurigana = (element) => {
    if(!element.val().trim()) {
      showError(element, "お名前（フリガナ）を入力してください。");
      return false;
    }else if(!element.val().match(/^[ァ-ヶー 　]+$/)) {
      showError(element, "カタカナで名前を入力してください。");
      return false;
    }
    return true;
  }

  //希望コースのバリデーション
  const validatedCourse = (element, checkedElements, elementJob) => {
  
    const checkedElementsArray = checkedElements.toArray().map((e) => e.value);
     
    if(checkedElementsArray .length === 0) {
      showError(element, "コースを選択してください。", true);
      return false;
     }else if(checkedElementsArray.length === 1) {
      if(checkedElementsArray[0] === "online") {
        showError(element, "オンラインで受講するコースも一緒に選択してください。",true);
        return false;
      } 
    }else if(checkedElementsArray.length === 2) {
      if(checkedElementsArray[0] !== "online" && checkedElementsArray[1] !== "online") {
        showError(element, "オンラインコースを希望する場合を除いて同時に2つ以上のコースは選択できません。", true);
        return false;
      }
    }else if(checkedElementsArray.length > 2) {
      showError(element, "同時に2つ以上のコースは選択できません", true);
      return false;
    }
    
    if(elementJob.val() === "infant" && !checkedElementsArray.includes("infant")) {
      showError(element, "「学年・ご職業」で「幼児」を選択した場合は「幼児コース」を選択してください。");
      return false;
    }else if(elementJob.val() === "elementary" && !checkedElementsArray.includes("elementary")) {
      showError(element, "「学年・ご職業」で「小学生」を選択した場合は「小学生コース」を選択してください。");
      return false;
    }else if(elementJob.val() === "middle" && !checkedElementsArray.includes("middle")) {
      showError(element, "「学年・ご職業」で「中学生」を選択した場合は「中学生コース」を選択してください。");
      return false;
     }else if(elementJob.val() === "high" && !checkedElementsArray.includes("high")) {
      showError(element, "「学年・ご職業」で「高校生」を選択した場合は「高校生コース」を選択してください。");
      return false;
     }else if(elementJob.val() === "junior" && (!checkedElementsArray.includes("daily") && !checkedElementsArray.includes("business"))) {
      showError(element, "「学年・ご職業」で「短大生」を選択した場合は「日常英会話コース」か「ビジネス英会話コース」を選択してください。");
      return false
     }else if(elementJob.val() === "college" && (!checkedElementsArray.includes("daily") && !checkedElementsArray.includes("business"))) {
      showError(element, "「学年・ご職業」で「大学生」を選択した場合は「日常英会話コース」か「ビジネス英会話コース」を選択してください。");
      return false;
     }else if(elementJob.val() === "technical" && (!checkedElementsArray.includes("daily") && !checkedElementsArray.includes("business"))) {
      showError(element, "「学年・ご職業」で「専門学校生」を選択した場合は「日常英会話コース」か「ビジネス英会話コース」を選択してください。");
      return false;
     }else if(elementJob.val() === "professional" && (!checkedElementsArray.includes("daily") && !checkedElementsArray.includes("business"))) {
      showError(element, "「学年・ご職業」で「社会人」を選択した場合は「日常英会話コース」か「ビジネス英会話コース」を選択してください。");
      return false;
     }else if(elementJob.val() === "others" && (!checkedElementsArray.includes("daily") && !checkedElementsArray.includes("business"))) {
      showError(element, "「学年・ご職業」で「その他」を選択した場合は「日常英会話コース」か「ビジネス英会話コース」を選択してください。");
      return false;
     }
   return true;
  }

  //メールアドレスのバリデーション
  const validatedEmail = (element) => {
    if(!element.val().trim()) {
      showError(element, "メールアドレスを入力してください。");
      return false;
    }else if(!element.val().match(/^[A-Za-z0-9][A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)) {
      showError(element, "正しいメールアドレスを入力してください。");
      return false;
    } 
    return true;
  }

  //電話番号のバリデーション
  const validatedTelNumber = (element1, element2, element3, element4) => {
      if(!element1.val().trim() || !element2.val().trim() || !element3.val().trim()) {
      showError(element4, "電話番号を入力してください。");
      return false;
    }else if(!element1.val().match(/^\d{2,5}$/) || !element2.val().match(/^\d{2,5}$/) || !element3.val().match(/^\d{3,4}$/)) {
      showError(element4, "正しい電話番号を入力してください。");
      return false;
    }
    return true;
  }

  //郵便番号のバリデーション
  const validatedZipCode = (element1, element2, element3) => {
    if(!element1.val().trim() || !element2.val().trim()) {
      showError(element3, "郵便番号を入力してください。");
      return false;
    }else if(!element1.val().match(/^\d{3}$/) || !element2.val().match(/^\d{4}$/)) {
      showError(element3, "正しい郵便番号を入力してください。");
      return false;
    }
    return true;
  }
  
  //希望日のバリデーション
  const validatedPreferredDate = (element) => {

    const selectedDate = element.datepicker("getDate");
  
    if(!element.val().trim()) {
       showError(element, "希望日を選択してください。");
      return false;
    }
    
    if(!selectedDate) {
      showError(element, "カレンダーから希望日を選択してください。");
      return false;
    }

    // 入力文字列とDatepickerが認識した日付の一致を確認
    const formattedDate = $.datepicker.formatDate("yy年mm月dd日", selectedDate);

    if(selectedDate !== formattedDate) {
      showError(element, "カレンダーから希望日を選択してください。");
      return false;
    }

    const selectedDay = selectedDate.getDay();
    const holiday = JapaneseHolidays.isHoliday(selectedDate);
    const m = ("0" + (selectedDate.getMonth() + 1)).slice(-2);
    const d = ("0" + selectedDate.getDate()).slice(-2);
    const monthDay = m + "-" + d;
   
    if(selectedDay === 0 || holiday !== undefined || newYearHoliday.includes(monthDay) ) {
      showError(element, "日曜日、祝日、年末年始は選択できません。");
      return false;
    }
    return true;
  }

  //希望時間帯のバリデーション
  const validatedLessonTime = (elementDate, elementTime) => {
    const selectedDate = elementDate.datepicker("getDate");

     if(!elementTime.val()) {
      showError(elementTime, "希望時間帯を入力してください。");
      return false;
    }

    if(!selectedDate) {
      return true;
    }
    
    const selectedDay = selectedDate.getDay();
    
    if(selectedDay === 6 && targetTime.includes(elementTime.val())) {
      showError(elementTime, "土曜日の17:00-21:00は受付時間外です。");
      return false;
    }
    return true;
  }
  
  //エラーメッセージを表示する
  const showError = (element, errorMessage, isCourse = false)=> {
    if(!isCourse) {
      element.addClass("error");
    }
    element.closest("dd").append('<p class="error-message">' + errorMessage + '</p>');
  }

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

  removeError($(".preferred-date"));
  removeError($(".lesson-time"));
  removeError($(".free-trial-name1"));
  removeError($(".free-trial-name2"));
  removeError($(".job"));
  removeError($(".free-trial-email"));
  removeError($(".tel1, .tel2, .tel3"));
  removeError($(".free-trial-course"), true);

  removeError($(".brochure-name1"));
  removeError($(".brochure-name2"));
  removeError($(".zip1, .zip2"));
  removeError($(".brochure-email"));
  removeError($('.brochure-course'), true);
  removeError($(".pref"));
  removeError($(".address1"));
  removeError($(".address2"));  

   //住所自動入力ボタンを押した後に都道府県,市町村区,のエラーを非表示にする
    $(".zip-button").on("click", () => {
      setTimeout(() => {
        [$(".pref"), $(".address1"), $(".address2")].forEach((element) => {
          if(element.val() !== "") {
            element.removeClass("error");
            element.closest("dd").find(".error-message").remove();
          }
        });
      }, 400);
    });
    
    //無料レッスン申し込みのボタンを押したときの処理
    $(".free-trial-form").on("submit",(e) => {
      e.preventDefault();
    let isValid = true;

    $(e.currentTarget).find(".error-message").remove();
    $(e.currentTarget).find("input, select").removeClass('error');    
   
    if(!validatedInput($(".free-trial-name1"), "お名前を入力してください。")) isValid = false;
    if(!validatedFurigana($(".free-trial-name2"))) isValid = false;
    if(!validatedInput($(".job"),"学年・職業を選択してください。")) isValid = false;
    if(!validatedPreferredDate($(".preferred-date"))) isValid = false;
    if(!validatedLessonTime($(".preferred-date"), $(".lesson-time"))) isValid = false;
    if(!validatedCourse($("input[name='free-trial-course']"), $("input[name='free-trial-course']:checked"), $(".job"))) isValid = false;
    if(!validatedEmail($(".free-trial-email"))) isValid = false;
    if(!validatedTelNumber($(".tel1"), $(".tel2"), $(".tel3"), $(".tel1, .tel2, .tel3"))) isValid = false;

    if(!isValid) e.preventDefault();
  });

   //資料請求のボタンを押したときの処理
  $(".brochure-form").on("submit",(e) => {
    let isValid = true;
    $(e.currentTarget).find(".error-message").remove();
    $(e.currentTarget).find("input, select").removeClass('error');

    if(!validatedInput($(".brochure-name1"), "お名前を入力してください。")) isValid = false;
    if(!validatedFurigana($(".brochure-name2"))) isValid = false;
    if(!validatedInput($(".pref"), "都道府県を選択してください。")) isValid = false;
    if(!validatedInput($(".address1"), "市町村区を入力してください。")) isValid = false;
    if(!validatedInput($(".address2"), "町域・番地を入力してください。")) isValid = false; 
    if(!validatedEmail($(".brochure-email"))) isValid = false;
    if(!validatedCourse($("input[name='brochure-course']"), $("input[name='brochure-course']:checked"))) isValid = false;
    if(!validatedZipCode($(".zip1"), $(".zip2"), $(".zip1, .zip2"))) isValid = false;

    if(!isValid) e.preventDefault();
  });
});

 
