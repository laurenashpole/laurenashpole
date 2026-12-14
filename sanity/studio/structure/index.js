export const structure = (S) => {
  return S.list()
    .id('root')
    .title('Content')
    .items([
      S.documentTypeListItem('font').title('Fonts'),
      S.documentTypeListItem('fontTag').title('Tags'),
      S.divider(),
      S.documentTypeListItem('post').title('Posts'),
      S.documentTypeListItem('affiliate').title('Affiliates'),
    ]);
};
