import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleReplacementUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    revisionId!: string;

    @Field(() => String, {nullable:false})
    absenceId!: string;

    @Field(() => String, {nullable:false})
    originalAssignmentId!: string;

    @Field(() => String, {nullable:false})
    coverEmployeeId!: string;

    @Field(() => String, {nullable:true})
    coverAssignmentId?: string;

    @Field(() => String, {nullable:true})
    note?: string;
}
