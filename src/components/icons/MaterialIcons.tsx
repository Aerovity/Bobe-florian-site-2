interface IconProps {
  className?: string;
  size?: number;
}

export function StarIcon({ className = "", size = 32 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="m623-264-39-161 126-110-166-14-64-152v351l143 86ZM196-68l75-324L19-610l332-28 129-306 129 306 332 28-252 218 76 324-285-173L196-68Z" />
    </svg>
  );
}

export function CommunityIcon({ className = "", size = 32 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="M210.66-312q-36.95 0-62.3-26.05Q123-364.1 123-401.55T148.48-465q25.49-26 62.15-26 37.48 0 63.93 26.21Q301-438.58 301-401.12q0 37.45-26.28 63.28Q248.44-312 210.66-312Zm537.68 0q-37.78 0-64.06-26.05T658-401.55Q658-439 684.28-465t64.06-26q36.95 0 62.8 26.21Q837-438.58 837-401.12q0 37.45-25.86 63.28Q785.29-312 748.34-312ZM480.5-356q-45.5 0-77.5-31t-32-76.5q0-46.5 32-78.5t77.5-32q45.5 0 77 32t31.5 78.5q0 45.5-31.5 76.5t-77 31ZM270-66q15-73 73.3-122.5T479.5-238q78.9 0 137.7 49.5Q676-139 691-66H270ZM40-66q0-72 49.98-122 49.97-50 121.02-50 27 0 51 7t45 20.83q-31 28.1-51 65.14Q236-108 229.37-66H40Zm692 0q-8-42-27.43-79.09T654-210q20-13 44-20.5t49.52-7.5q72.07 0 122.78 50Q921-138 921-66H732ZM66-506l-56-74 470-360 169 129v-86h136v189.41L950-580l-56 74-414-315L66-506Z" />
    </svg>
  );
}

export function CoachIcon({ className = "", size = 32 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="M352-72v-534q-95-25-152.5-95T142-862h83q0 77 59.5 130.5T428-678h94q41 0 62.5 7t52.5 34l192 179-60 60-174-163v489h-82v-263h-78v263h-83Zm62-693q-24-25-24-59 0-36 24-60.5t59.5-24.5q35.5 0 60 24.5T558-824q0 34-24.5 59t-60 25q-35.5 0-59.5-25Z" />
    </svg>
  );
}

export function FeedbackIcon({ className = "", size = 32 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="m363-383 117-71 117 71-31-133 104-90-137-11-53-126-53 126-137 11 104 90-31 133ZM55-55v-756q0-39.46 27.47-67.23Q109.95-906 149-906h662q39.46 0 67.23 27.77Q906-850.46 906-811v502q0 39.05-27.77 66.52Q850.46-215 811-215H215L55-55Zm134-254h622v-502H149v548l40-46Zm-40 0v-502 502Z" />
    </svg>
  );
}

export function ClassroomIcon({ className = "", size = 32 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="M15-122v-121q0-42.3 21.7-76.1Q58.39-352.9 97-371q75-32 136.47-47 61.48-15 126.55-15 66.98 0 127.48 14.5T623-371q38.34 16.83 60.67 50.7Q706-286.43 706-243.05V-122H15Zm762 0v-119q0-65-31.5-109.5T660-431q61 9 115.5 23.5T866-375q36 19 57.5 54.81t21.5 82.24V-122H777ZM243-539q-45-45-45-117.5T243.04-774q45.05-45 117-45 71.96 0 117.46 45T523-656.5q0 72.5-45.25 117.5t-117.5 45Q288-494 243-539Zm468.55-.5Q666.11-494 593.75-494q-12.06 0-24.4-2-12.35-2-26.35-7 26-27 38.5-65.85 12.5-38.85 12.5-87.5t-12.65-86.13q-12.66-37.49-38.35-67.65 12-3.87 25.24-6.37 13.24-2.5 25.51-2.5 71.99 0 117.62 45.49 45.63 45.49 45.63 117 0 71.51-45.45 117.01ZM109-216h502v-23q0-15.35-9.5-29.82T578-289q-68-29-114-39t-104-10q-56 0-104 10t-115 39q-13 5.56-22.5 20.08Q109-254.41 109-239v23Zm308.5-383.38q22.5-22.38 22.5-57 0-34.62-22.38-57.12t-57-22.5q-34.62 0-57.12 22.38t-22.5 57q0 34.62 22.38 57.12t57 22.5q34.62 0 57.12-22.38ZM360-216Zm0-441Z" />
    </svg>
  );
}

export function MasteryIcon({ className = "", size = 32 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="M181-105v-94h599v94H181Zm1-178-54-342q-3.44 2-6 2.5t-6 .5q-26.33-3-43.67-22Q55-663 55-690q0-28.08 19.36-48.04Q93.71-758 121.65-758q27.93 0 48.14 19.96T190-690q0 7.05-2 13.03-2 5.97-5 9.97l127 56 128-177q-12-8-19-20.82-7-12.81-7-29.18 0-28.5 19.96-48.25T480-906q28.08 0 48.04 19.75T548-838q0 16.37-7 29.18Q534-796 522-788l128 177 127-56q-3-4-5-9.97-2-5.98-2-13.03 0-28.08 20.06-48.04T837.35-758q28.23 0 48.44 19.96Q906-718.08 906-690q0 27-18.5 46T843-622q-3.44 0-5.5-1t-5.5-3l-54 343H182Zm80-95h436l26-164-105 48-139-193-139 193-106-48 27 164Zm218 0Z" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "", size = 32 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="m486-298 66-67-68-68h169v-94H484l68-68-66-67-182 182 182 182Zm-5.86 243Q392-55 314.51-88.08q-77.48-33.09-135.41-91.02-57.93-57.93-91.02-135.27Q55-391.72 55-479.86 55-569 88.08-646.49q33.09-77.48 90.86-134.97 57.77-57.48 135.19-91.01Q391.56-906 479.78-906q89.22 0 166.83 33.45 77.6 33.46 135.01 90.81t90.89 134.87Q906-569.34 906-480q0 88.28-33.53 165.75t-91.01 135.28q-57.49 57.8-134.83 90.89Q569.28-55 480.14-55Zm-.14-94q138 0 234.5-96.37T811-480q0-138-96.5-234.5t-235-96.5q-137.5 0-234 96.5t-96.5 235q0 137.5 96.37 234T480-149Zm0-331Z" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "", size = 32 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="m474-298 182-182-182-182-66 67 68 68H307v94h169l-68 68 66 67Zm6.14 243Q392-55 314.51-88.08q-77.48-33.09-135.41-91.02-57.93-57.93-91.02-135.27Q55-391.72 55-479.86 55-569 88.08-646.49q33.09-77.48 90.86-134.97 57.77-57.48 135.19-91.01Q391.56-906 479.78-906q89.22 0 166.83 33.45 77.6 33.46 135.01 90.81t90.89 134.87Q906-569.34 906-480q0 88.28-33.53 165.75t-91.01 135.28q-57.49 57.8-134.83 90.89Q569.28-55 480.14-55Zm-.14-94q138 0 234.5-96.37T811-480q0-138-96.5-234.5t-235-96.5q-137.5 0-234 96.5t-96.5 235q0 137.5 96.37 234T480-149Zm0-331Z" />
    </svg>
  );
}

export function StarHalfIcon({ className = "", size = 20 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="m606-286-33-144 111-96-146-13-58-136v312l126 77ZM233-91l65-281L80-564l288-25L480-868l112 279 288 25-218 192 65 281-247-149L233-91Z" />
    </svg>
  );
}

export function CheckCircleIcon({ className = "", size = 20 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" />
    </svg>
  );
}

export function StarFilledIcon({ className = "", size = 20 }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" height={size} viewBox="0 -960 960 960" width={size} fill="currentColor" className={className}>
      <path d="M196-68l75-324L19-610l332-28 129-306 129 306 332 28-252 218 76 324-285-173L196-68Z" />
    </svg>
  );
}
