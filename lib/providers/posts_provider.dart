import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/post.dart';

final dioProvider = Provider((ref) => Dio(BaseOptions(baseUrl: 'https://jsonplaceholder.typicode.com')));

class PostsNotifier extends AsyncNotifier<List<Post>> {
  @override
  Future<List<Post>> build() async {
    return _fetchPosts();
  }

  Future<List<Post>> _fetchPosts() async {
    final dio = ref.read(dioProvider);
    final response = await dio.get('/posts');
    final data = response.data as List;
    return data.map((e) => Post.fromJson(e)).toList();
  }

  Future<void> addPost(String title, String body) async {
    final dio = ref.read(dioProvider);
    // Optimistic update or wait for server
    state = const AsyncValue.loading();
    try {
      await dio.post('/posts', data: {
        'title': title,
        'body': body,
        'userId': 1,
      });
      // JSONPlaceholder doesn't persist, so we refresh data manually or refetch
      // The task requirements say: "обов'язково викликати ref.invalidate(postsProvider)"
      ref.invalidateSelf();
    } catch (e, st) {
      state = AsyncValue.error(e, st);
    }
  }

  Future<void> refresh() async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() => _fetchPosts());
  }
}

final postsProvider = AsyncNotifierProvider<PostsNotifier, List<Post>>(() {
  return PostsNotifier();
});
