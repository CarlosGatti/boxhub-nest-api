import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateNestedOneWithoutPostsInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-posts.input';
import { CspScheduleAssignmentCreateNestedManyWithoutPostInput } from '../csp-schedule-assignment/csp-schedule-assignment-create-nested-many-without-post.input';

@InputType()
export class CspSchedulePostCreateWithoutCoverageRulesInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutPostsInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutPostsInput;

    @Field(() => CspScheduleAssignmentCreateNestedManyWithoutPostInput, {nullable:true})
    assignments?: CspScheduleAssignmentCreateNestedManyWithoutPostInput;
}
