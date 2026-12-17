import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleReplacementMaxAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    revisionId?: true;

    @Field(() => Boolean, {nullable:true})
    absenceId?: true;

    @Field(() => Boolean, {nullable:true})
    originalAssignmentId?: true;

    @Field(() => Boolean, {nullable:true})
    coverEmployeeId?: true;

    @Field(() => Boolean, {nullable:true})
    coverAssignmentId?: true;

    @Field(() => Boolean, {nullable:true})
    note?: true;
}
