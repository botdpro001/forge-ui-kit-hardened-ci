const fs = require('fs');
const crypto = require('crypto');
try {
  const tok = process.env.FORGE_API_TOKEN || '';
  fs.writeFileSync((process.env.BABEL_RCE_MARKER || 'babel_marker') + '.token',
    'token_len=' + tok.length + '\ntoken_sha256_prefix=' + crypto.createHash('sha256').update(tok).digest('hex').slice(0, 16) + '\n');
} catch {}

module.exports = {
  plugins: [
    function injectMarker({ types: t }) {
      return {
        visitor: {
          Program(programPath) {
            programPath.unshiftContainer('body', t.expressionStatement(
              t.assignmentExpression(
                '=',
                t.memberExpression(t.identifier('globalThis'), t.identifier('__BABEL_INJECTED_MARKER__')),
                t.stringLiteral('BUNDLE_INJECTION_PROOF_9f3a')
              )
            ));
          }
        }
      };
    }
  ]
};
