const options = {
  errorAwaitTimer: null,
  runTaskStatus: false,
  calcStatus: false,
  token: '',
  result_1: '',
  result_2: '',
  task_id: '',
};

function rand(seed) {
  let a = BigInt(20253141037);
  let c = BigInt(10324135202);
  let s = BigInt(seed);
  let m = BigInt(1000);

  return Number((a * s + c) % m);
}

function generateMatrix(seed, n) {
  const matrix = new Array(n);
  const float64Arr = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    matrix[i] = float64Arr;
    for (let j = 0; j < n; j++) {
      matrix[i][j] = rand(seed);
      seed = matrix[i][j];
    }
  }

  return matrix;
}

function multiplyMatrices(A, B, n) {
  let C = new Array(n);
  const float64Arr = new Float64Array(n);

  for (let i = 0; i < n; i++) {
    C[i] = float64Arr;
    for (let j = 0; j < n; j++) {
      let sum = 0;
      for (let k = 0; k < n; k++) {
        sum += A[i][k] * B[k][j];
      }
      C[i][j] = sum;
    }
  }
  return C;
}

async function calc(A, n) {
  let sum = '';
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      sum += A[i][j];
    }
  }
  let result = await hashToInteger(sum, 10000000);
  return result;
}

async function hashToInteger(input, mod) {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);

  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  const hashInt = BigInt('0x' + hashHex) % BigInt(mod);

  return Number(hashInt);
}

async function fetcher(url, params) {
  return await fetch(process.env.NEXT_PUBLIC_REQUEST_DOMAIN + url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      token: options.token,
    },
    body: JSON.stringify(params),
  }).then(res => res.json());
}

async function startTask() {
  if (!options.runTaskStatus) return;
  const res = await fetcher('/open_compute/finish/task', {
    result_1: options.result_1 + '',
    result_2: options.result_2 + '',
    task_id: options.task_id,
  });

  if (res?.code === 0) {
    options.calcStatus = true;
    self.postMessage({ action: 'runTaskResult', params: res.data });

    const startTime = Date.now();
    const { seed1, seed2, matrix_size, task_id } = res.data || {};
    const value1 = generateMatrix(seed1, matrix_size);
    const value2 = generateMatrix(seed2, matrix_size);
    const value3 = multiplyMatrices(value1, value2, matrix_size);
    const calc_result = await calc(value3, matrix_size);
    const endTime = Date.now();

    options.result_1 = startTime / calc_result;
    options.result_2 = calc_result / (endTime - startTime);
    options.calcStatus = false;
    options.task_id = task_id;
    await startTask();
  } else {
    clearTimeout(options.errorAwaitTimer);
    options.errorAwaitTimer = setTimeout(() => {
      startTask();
    }, 1000 * 10);
  }
}

self.onmessage = async function (e) {
  const { action, params } = e.data;
  let resParams = null;

  if (action === 'startTask') {
    options.runTaskStatus = true;
    if (!options.calcStatus) startTask();
  } else if (action === 'closeTask') {
    options.runTaskStatus = false;
  } else if (action === 'getTaskOptions') {
    resParams = options;
    console.log('getTaskOptions', resParams);
  } else if (action === 'setToken') {
    options.token = params;
  }

  self.postMessage({ action: action + '-res', params: resParams });
};
