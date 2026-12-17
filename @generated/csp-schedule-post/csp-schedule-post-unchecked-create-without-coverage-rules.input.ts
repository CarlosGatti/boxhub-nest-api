import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentUncheckedCreateNestedManyWithoutPostInput } from '../csp-schedule-assignment/csp-schedule-assignment-unchecked-create-nested-many-without-post.input';

@InputType()
export class CspSchedulePostUncheckedCreateWithoutCoverageRulesInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspScheduleAssignmentUncheckedCreateNestedManyWithoutPostInput, {nullable:true})
    assignments?: CspScheduleAssignmentUncheckedCreateNestedManyWithoutPostInput;
}
