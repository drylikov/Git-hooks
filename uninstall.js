const fs = require('fs');
const path = require('path');

const detectGitDir = require('./git-dir');

// Hard to catch this output if there's no new-line after the script runs.
process.on('exit', () => console.log());

const gitDir = detectGitDir();

if (!gitDir || !fs.existsSync(gitDir) || !fs.statSync(gitDir).isDirectory()) {
	console.error('△  @drylikov/git-hooks: .git/hooks directory not found or is not a directory; ignoring Git hook uninstallation:', gitDir || 'reached filesystem boundary (root or drive)');
	process.exit(0);
}

const hooksDir = path.join(gitDir, 'hooks');

// Uninstall each of the hooks
function uninstallHook(name) {
	const hookPath = path.join(hooksDir, name);

	let stats;
	try {
		stats = fs.lstatSync(hookPath);
	} catch (err) {
		if (err.code === 'ENOENT') {
			return;
		}
		throw err;
	}

	const isOneOfOurs = stats.isSymbolicLink() && fs.readlinkSync(hookPath).match(/\.\/_do_hook(\.cjs)?/);

	if (!isOneOfOurs) {
		console.error(`△  @drylikov/git-hooks: hook '${name}' appears to be a user-defined hook; skipping: ${hookPath}`);
		return;
	}

	fs.unlinkSync(hookPath);
}

[
	'applypatch-msg',
	'pre-applypatch',
	'post-applypatch',
	'pre-commit',
	'prepare-commit-msg',
	'commit-msg',
	'post-commit',
	'pre-rebase',
	'post-checkout',
	'post-merge',
	'pre-push',
	'pre-receive',
	'update',
	'post-receive',
	'post-update',
	'push-to-checkout',
	'pre-auto-gc',
	'post-rewrite',
	'rebase',
	'sendemail-validate'
].forEach(uninstallHook);

function removeIfExists(filePath) {
	if (fs.existsSync(filePath)) {
		fs.unlinkSync(filePath);
	}
}

removeIfExists(path.join(hooksDir, '_do_hook.cjs'));
removeIfExists(path.join(hooksDir, '_detect_package_hooks.cjs'));
// Legacy paths without .cjs extension (migration cleanup).
removeIfExists(path.join(hooksDir, '_do_hook'));
removeIfExists(path.join(hooksDir, '_detect_package_hooks'));

console.error('△  @drylikov/git-hooks: hooks uninstalled successfully');
