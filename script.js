'use strict';

// The lab models two request paths locally; it does not call a backend.
const scenarios = {
    normal: [
        ['client', 'REQUEST RECEIVED', 'The client sends a request to the API.'],
        ['gateway', 'ROUTING', 'The gateway validates and routes the request to the appropriate service.'],
        ['service', 'PROCESSING', 'The service applies business logic and prepares a write.'],
        ['data', 'PERSISTED', 'The data store commits the change. An outbox record can be written in the same transaction.'],
        ['worker', 'COMPLETED', 'An asynchronous worker processes the published event. The client can receive a successful response after persistence.']
    ],
    failure: [
        ['client', 'REQUEST RECEIVED', 'The client sends a request.'],
        ['gateway', 'ROUTING', 'The gateway routes the request to the service.'],
        ['service', 'DEPENDENCY TIMEOUT', 'A downstream dependency does not respond within its deadline.'],
        ['service', 'RETRY POLICY', 'The service retries a transient failure only when the operation is safe to repeat, using a bounded retry budget.'],
        ['gateway', 'DEGRADED RESPONSE', 'The retry budget is exhausted. Return a controlled error rather than claiming the operation succeeded.']
    ]
};

const lab = {
    nodes: [...document.querySelectorAll('.lab-node')],
    choices: [...document.querySelectorAll('[data-scenario]')],
    step: document.getElementById('lab-step'),
    heading: document.getElementById('lab-heading'),
    message: document.getElementById('lab-message'),
    state: document.getElementById('lab-state'),
    next: document.getElementById('lab-next'),
    reset: document.getElementById('lab-reset')
};

let scenario = 'normal';
let step = -1;

function renderLab() {
    lab.nodes.forEach(node => node.classList.remove('active', 'error'));

    if (step < 0) {
        lab.step.textContent = '01 / READY';
        lab.heading.textContent = 'Follow the request.';
        lab.message.textContent = scenario === 'normal'
            ? 'Run a conceptual simulation to see how the components work together.'
            : 'Run a dependency failure scenario to explore timeouts, safe retries and controlled errors.';
        lab.state.textContent = 'READY';
        lab.next.textContent = 'Run simulation →';
        return;
    }

    const stages = scenarios[scenario];
    const [nodeName, title, message] = stages[step];
    const activeNode = lab.nodes.find(node => node.dataset.node === nodeName);
    const isLastStep = step === stages.length - 1;

    activeNode.classList.add('active');
    if (scenario === 'failure' && step === 2) {
        activeNode.classList.add('error');
    }

    lab.step.textContent = `STEP ${step + 1} / ${stages.length}`;
    lab.heading.textContent = title;
    lab.message.textContent = message;
    lab.state.textContent = isLastStep
        ? (scenario === 'failure' ? 'CONTROLLED ERROR' : 'COMPLETED')
        : 'RUNNING';
    lab.next.textContent = isLastStep ? 'Replay →' : 'Next step →';
}

function resetLab() {
    step = -1;
    renderLab();
}

lab.choices.forEach(button => {
    button.addEventListener('click', () => {
        scenario = button.dataset.scenario;
        lab.choices.forEach(choice => {
            choice.setAttribute('aria-pressed', String(choice === button));
        });
        resetLab();
    });
});

lab.next.addEventListener('click', () => {
    step = (step + 1) % scenarios[scenario].length;
    renderLab();
});

lab.reset.addEventListener('click', resetLab);

// Highlight the navigation item for the section currently in view.
const navLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const navSections = navLinks.map(link => document.querySelector(link.hash));

function updateNavigation() {
    let current = -1;
    const headerOffset = 170;

    navSections.forEach((section, index) => {
        if (section.getBoundingClientRect().top < headerOffset) {
            current = index;
        }
    });

    navLinks.forEach((link, index) => {
        if (index === current) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();
