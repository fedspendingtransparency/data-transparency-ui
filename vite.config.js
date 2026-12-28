// / <reference types="@vitest/browser-playwright" />
import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig, esmExternalRequirePlugin } from 'vite';
import { fileURLToPath } from 'url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import autoprefixer from 'autoprefixer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Runtime packages that consumers install themselves (dependencies/peerDependencies).
// Keep them out of the bundle to avoid shipping duplicate copies.
const externalDeps = [
    /^react(-dom)?(\/.+)?$/,
    /^lodash(-es)?(\/.+)?$/,
    /^@fortawesome\/.+$/,
    'accounting',
    'classnames',
    'prop-types',
    'react-transition-group'
];

// Babel options shared by the build and the dependency optimizer.
// JSX syntax/transform, class properties, optional chaining and object spread
// are already covered by @babel/preset-react and @babel/preset-env.
const reactOptions = {
    babel: {
        plugins: [
            'babel-plugin-react-compiler',
            '@babel/plugin-transform-runtime'
        ],
        presets: ['@babel/preset-react', '@babel/preset-env'],
        // Don't read babel.config.js (that file is only used by Jest)
        babelrc: false,
        configFile: false
    }
};


// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon

export default defineConfig({
    css: {
        devSourcemap: true,
        preprocessorOptions: {
            scss: {
                quietDeps: true,
                loadPaths: ["./styles/components/cards",
                    "./styles/components/infoTooltip",
                    "./styles/components/pagination",
                    "./styles/components/quarterPicker",
                    "./styles/components/table"]
            }
        },
        postcss: {
            plugins: [
                autoprefixer({}) // add options if needed
            ]
        }
    },
    build: {
        cssCodeSplit: false,
        commonjsOptions: { transformMixedEsModules: true },
        outDir: path.resolve(__dirname, "./dist"),
        rolldownOptions: {
            input: "./index.js",
            plugins: [
                esmExternalRequirePlugin({ external: externalDeps })
            ],
            external: externalDeps,
            output: {
                globals: {
                    react: 'React',
                    'lodash-es': '_',
                    'prop-types': 'PropTypes',
                    accounting: 'accounting',
                    'react-dom': 'ReactDOM',
                    classnames: 'classNames',
                    'react-transition-group': 'ReactTransitionGroup',
                    'react/jsx-runtime': 'jsxRuntime',
                    '@fortawesome/react-fontawesome': 'FontAwesomeReact',
                    '@fortawesome/free-solid-svg-icons': 'FontAwesomeFreeSolid',
                    '@fortawesome/free-regular-svg-icons': 'FontAwesomeFreeRegular',
                    '@fortawesome/free-brands-svg-icons': 'FontAwesomeFreeBrands',
                }
            }
        },
        lib: {
            entry: './index.js',
            name: 'data-transparency-ui',
            fileName: (format) => `index.${format}.js`,
            formats: ['es', 'umd', 'cjs'] // Set your required formats
        }
    },
    optimizeDeps: {
        rolldownOptions: {
            resolve: {
                extensions: ['.js', '.jsx']
            },
            plugins: [
                react(reactOptions)]
        }
    },
    plugins: [
        react(reactOptions)
    ],
    test: {
        projects: [{
            extends: true,
            plugins: [
                // The plugin will run tests for the stories defined in your Storybook config
                // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
                storybookTest({
                    configDir: path.join(__dirname, '.storybook')
                })],
            test: {
                name: 'storybook',
                browser: {
                    enabled: true,
                    headless: true,
                    provider: playwright({}),
                    instances: [{
                        browser: 'chromium'
                    }]
                },
                setupFiles: ['.storybook/vitest.setup.ts']
            }
        }]
    }
});
