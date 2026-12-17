import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleAbsenceCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    revisionId?: true;

    @Field(() => Boolean, {nullable:true})
    assignmentId?: true;

    @Field(() => Boolean, {nullable:true})
    absenceType?: true;

    @Field(() => Boolean, {nullable:true})
    note?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
