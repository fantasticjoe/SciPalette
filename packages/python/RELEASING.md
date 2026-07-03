# Releasing `scipalette` to PyPI

The package is prepared and validated — only the upload is left, and that requires
your PyPI account. As of prep, the name **`scipalette` is available on PyPI**.

## Status (verified during prep)

- `python -m build` produces a wheel + sdist cleanly.
- `twine check dist/*` → **PASSED** for both artifacts.
- Metadata is complete (readme, license, classifiers, URLs, `Typed`).

## One-time setup

```bash
python3 -m pip install --upgrade build twine
```

Create a PyPI account and an API token at <https://pypi.org/manage/account/token/>
(scope it to the project after the first upload, or use a global token for the first).
Trusted Publishing via GitHub Actions is a good later option — see
<https://docs.pypi.org/trusted-publishers/>.

## Release steps

From the repo root:

```bash
# 1. (optional) refresh bundled data from the site catalog
npm run build
python3 packages/python/scripts/generate_data.py

# 2. bump the version in packages/python/pyproject.toml (e.g. 0.1.0 -> 0.1.1)

# 3. build fresh artifacts
cd packages/python
rm -rf dist
python3 -m build

# 4. validate
python3 -m twine check dist/*

# 5. (recommended) dry-run on TestPyPI first
python3 -m twine upload --repository testpypi dist/*
#    then verify:  pip install -i https://test.pypi.org/simple/ scipalette

# 6. publish to PyPI
python3 -m twine upload dist/*
```

`twine` will prompt for credentials; use `__token__` as the username and your API
token (starting `pypi-`) as the password.

## After release

- Tag it: `git tag py-v0.1.0 && git push --tags`.
- Install check: `pip install "scipalette[mpl]"`.
- Bump `version` for the next cycle.
