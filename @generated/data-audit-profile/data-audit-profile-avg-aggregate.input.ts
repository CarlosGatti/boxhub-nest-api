import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DataAuditProfileAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    auditRunId?: true;

    @Field(() => Boolean, {nullable:true})
    yearsInBusiness?: true;

    @Field(() => Boolean, {nullable:true})
    yearsInArea?: true;

    @Field(() => Boolean, {nullable:true})
    contractsCompleted?: true;

    @Field(() => Boolean, {nullable:true})
    documentReferenceCount?: true;

    @Field(() => Boolean, {nullable:true})
    profileCompleteness?: true;
}
