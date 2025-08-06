// Repository selector: chooses which DB repository to use at runtime
const reviewMongoRepository = require('./reviewMongoRepository');
const reviewPostgresRepository = require('./reviewPostgresRepository');

// This will be set at server startup
let activeRepo = null;

function setRepository(dbType) {
  if (dbType === 'postgres') {
    activeRepo = reviewPostgresRepository;
  } else {
    activeRepo = reviewMongoRepository;
  }
}

function getRepository() {
  if (!activeRepo) throw new Error('Repository not set!');
  return activeRepo;
}

module.exports = { setRepository, getRepository };
