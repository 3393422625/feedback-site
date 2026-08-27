(() => {
  "use strict";

  const config = window.FEEDBACK_CONFIG || {};
  const form = document.querySelector("#feedback-form");
  const message = document.querySelector("#message");
  const email = document.querySelector("#email");
  const messageError = document.querySelector("#message-error");
  const emailError = document.querySelector("#email-error");
  const characterCount = document.querySelector("#character-count");
  const formStatus = document.querySelector("#form-status");
  const submitButton = document.querySelector("#submit-button");
  const buttonLabel = submitButton.querySelector(".button-label");
  const successPanel = document.querySelector("#success-panel");
  const submitAnother = document.querySelector("#submit-another");
  const siteNames = document.querySelectorAll("[data-site-name]");
  const siteSubtitle = document.querySelector("[data-site-subtitle]");

  const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

  const accessKeyIsConfigured = () =>
    /^[a-zA-Z0-9-]{20,}$/.test(config.WEB3FORMS_ACCESS_KEY || "");

  const setFieldError = (field, errorElement, text) => {
    field.setAttribute("aria-invalid", "true");
    errorElement.textContent = text;
    errorElement.hidden = false;
  };

  const clearFieldError = (field, errorElement) => {
    field.removeAttribute("aria-invalid");
    errorElement.textContent = "";
    errorElement.hidden = true;
  };

  const showStatus = (text, state = "info") => {
    formStatus.textContent = text;
    formStatus.dataset.state = state;
    formStatus.hidden = false;
  };

  const hideStatus = () => {
    formStatus.hidden = true;
    formStatus.textContent = "";
    delete formStatus.dataset.state;
  };

  const updateCharacterCount = () => {
    characterCount.textContent = `${message.value.length} / 2000`;
  };

  const validateForm = () => {
    let valid = true;
    const trimmedMessage = message.value.trim();

    clearFieldError(message, messageError);
    clearFieldError(email, emailError);

    if (!trimmedMessage) {
      setFieldError(message, messageError, "请填写具体意见后再提交。");
      valid = false;
    } else if (trimmedMessage.length < 10) {
      setFieldError(message, messageError, "再多写一点吧，至少需要 10 个字。");
      valid = false;
    }

    if (email.value && !email.validity.valid) {
      setFieldError(email, emailError, "请输入有效的邮箱地址，或将此项留空。");
      valid = false;
    }

    if (!valid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
    }

    return valid;
  };

  const setBusy = (busy) => {
    submitButton.disabled = busy;
    submitButton.setAttribute("aria-busy", String(busy));
    buttonLabel.textContent = busy ? "正在提交" : "提交意见";
  };

  siteNames.forEach((element) => {
    element.textContent = config.SITE_NAME || "听见";
  });

  if (config.SITE_NAME) {
    document.title = `${config.SITE_NAME}｜客户意见收集`;
  }

  if (config.SITE_SUBTITLE) {
    siteSubtitle.textContent = config.SITE_SUBTITLE;
  }

  document.querySelector("#current-year").textContent = new Date().getFullYear();
  updateCharacterCount();

  message.addEventListener("input", () => {
    updateCharacterCount();
    if (message.hasAttribute("aria-invalid")) {
      clearFieldError(message, messageError);
    }
  });

  email.addEventListener("input", () => {
    if (email.hasAttribute("aria-invalid")) {
      clearFieldError(email, emailError);
    }
  });

  window.addEventListener("offline", () => {
    showStatus("网络似乎已断开。内容会保留，请恢复网络后再提交。", "error");
  });

  window.addEventListener("online", hideStatus);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideStatus();

    if (!validateForm()) return;

    if (!accessKeyIsConfigured()) {
      showStatus("表单尚未连接收件箱。请先在 config.js 中填写 Web3Forms Access Key。", "error");
      return;
    }

    if (!navigator.onLine) {
      showStatus("当前没有网络连接。内容已保留，请联网后重试。", "error");
      return;
    }

    setBusy(true);

    try {
      const formData = new FormData(form);
      formData.append("access_key", config.WEB3FORMS_ACCESS_KEY);
      formData.append("from_name", `${config.SITE_NAME || "听见"}客户意见`);

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || data?.success === false) {
        if (response.status === 429) {
          throw new Error("提交得有点频繁，请稍后再试。你的内容还在。 ");
        }

        const serviceMessage = data?.message || data?.body?.message;
        throw new Error(serviceMessage || "暂时无法提交，请稍后再试。你的内容还在。");
      }

      form.hidden = true;
      document.querySelector(".panel-heading").hidden = true;
      successPanel.hidden = false;
      successPanel.focus();
      form.reset();
      updateCharacterCount();
    } catch (error) {
      showStatus(error.message || "网络连接失败，请检查网络后重试。你的内容还在。", "error");
    } finally {
      setBusy(false);
    }
  });

  submitAnother.addEventListener("click", () => {
    successPanel.hidden = true;
    document.querySelector(".panel-heading").hidden = false;
    form.hidden = false;
    hideStatus();
    message.focus();
  });
})();

