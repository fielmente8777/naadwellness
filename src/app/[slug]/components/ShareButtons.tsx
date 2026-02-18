"use client";

interface ShareButtonsProps {
  url: string;
}

const openShareWindow = (url: string) => {
  window.open(
    url,
    "share-window",
    "width=600,height=500,top=100,left=100,noopener,noreferrer"
  );
};

export const FaceBookIcon = () => (
  <svg
    width={22}
    height={22}
    viewBox="0 0 22 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip0_146_4268)">
      <path
        d="M21.6562 11C21.6562 5.11328 16.8867 0.34375 11 0.34375C5.11328 0.34375 0.34375 5.11328 0.34375 11C0.34375 16.3187 4.24059 20.7273 9.33496 21.5273V14.0804H6.62793V11H9.33496V8.65219C9.33496 5.98168 10.9248 4.50656 13.3598 4.50656C14.526 4.50656 15.7455 4.71453 15.7455 4.71453V7.33563H14.4014C13.078 7.33563 12.665 8.15719 12.665 8.9998V11H15.6204L15.1478 14.0804H12.665V21.5273C17.7594 20.7273 21.6562 16.3187 21.6562 11Z"
        fill="#467FF7"
      />
    </g>
    <defs>
      <clipPath id="clip0_146_4268">
        <rect width={22} height={22} fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export const TwitterIcon = () => (
  <svg
    width={22}
    height={23}
    viewBox="0 0 22 23"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip0_146_4270)">
      <path
        d="M19.7386 6.76894C19.7525 6.96436 19.7525 7.15983 19.7525 7.35525C19.7525 13.3159 15.2157 20.1839 6.92386 20.1839C4.36928 20.1839 1.9962 19.444 0 18.1598C0.362957 18.2017 0.711906 18.2156 1.08883 18.2156C3.19666 18.2156 5.13704 17.5037 6.68654 16.2893C4.7043 16.2474 3.04313 14.9492 2.47079 13.1623C2.75 13.2042 3.02917 13.2321 3.32234 13.2321C3.72715 13.2321 4.132 13.1763 4.50888 13.0786C2.4429 12.6598 0.893363 10.8451 0.893363 8.65347V8.59765C1.49359 8.93268 2.19162 9.14206 2.93141 9.16995C1.71695 8.36029 0.921293 6.97833 0.921293 5.41487C0.921293 4.57732 1.1446 3.80955 1.53549 3.1395C3.75504 5.87554 7.09135 7.6623 10.8324 7.85777C10.7626 7.52274 10.7207 7.17379 10.7207 6.8248C10.7207 4.34 12.7309 2.31592 15.2296 2.31592C16.5278 2.31592 17.7004 2.86033 18.524 3.73977C19.543 3.54435 20.5202 3.16743 21.3857 2.65095C21.0506 3.69792 20.3387 4.57736 19.4035 5.1357C20.3109 5.03803 21.1903 4.78671 21.9999 4.43776C21.3858 5.33112 20.618 6.12677 19.7386 6.76894Z"
        fill="#467FF7"
      />
    </g>
    <defs>
      <clipPath id="clip0_146_4270">
        <rect width={22} height="22.5" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export const LinkedInIcon = () => (
  <svg
    width={22}
    height={23}
    viewBox="0 0 22 23"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip0_146_4274)">
      <path
        d="M19.25 1.625H2.7457C1.98945 1.625 1.375 2.24805 1.375 3.01289V19.4871C1.375 20.252 1.98945 20.875 2.7457 20.875H19.25C20.0063 20.875 20.625 20.252 20.625 19.4871V3.01289C20.625 2.24805 20.0063 1.625 19.25 1.625ZM7.19297 18.125H4.33984V8.93828H7.19727V18.125H7.19297ZM5.76641 7.68359C4.85117 7.68359 4.11211 6.94023 4.11211 6.0293C4.11211 5.11836 4.85117 4.375 5.76641 4.375C6.67734 4.375 7.4207 5.11836 7.4207 6.0293C7.4207 6.94453 6.68164 7.68359 5.76641 7.68359ZM17.8879 18.125H15.0348V13.6562C15.0348 12.5906 15.0133 11.2199 13.5523 11.2199C12.0656 11.2199 11.8379 12.3801 11.8379 13.5789V18.125H8.98477V8.93828H11.7219V10.193H11.7605C12.143 9.47109 13.0754 8.71055 14.4633 8.71055C17.3508 8.71055 17.8879 10.6141 17.8879 13.0891V18.125Z"
        fill="#467FF7"
      />
    </g>
    <defs>
      <clipPath id="clip0_146_4274">
        <rect width={22} height="22.5" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const ShareButtons = ({ url }: ShareButtonsProps) => {
  const encodedUrl = encodeURIComponent(url);

  return (
    <div className="flex items-center gap-4 mt-6 text-sm">
      <span>Share the Post:</span>

      <button
        onClick={() =>
          openShareWindow(
            `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`
          )
        }
      >
        <FaceBookIcon />
        <span className="sr-only">Facebook</span>
      </button>

      <button
        onClick={() =>
          openShareWindow(`https://twitter.com/intent/tweet?url=${encodedUrl}`)
        }
      >
        <TwitterIcon />
        <span className="sr-only">Twitter</span>
      </button>

      <button
        onClick={() =>
          openShareWindow(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
          )
        }
      >
        <LinkedInIcon />
        <span className="sr-only">LinkedIn</span>
      </button>
    </div>
  );
};

export default ShareButtons;
