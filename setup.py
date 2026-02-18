from setuptools import setup, find_packages

setup(
    name='flask-dragdrop',
    version='0.2.0',
    packages=find_packages(),
    include_package_data=True,
    install_requires=[
        'Flask>=2.0',
    ],
)