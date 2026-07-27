import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DataAuditShareAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    auditRunId?: true;

    @Field(() => Boolean, {nullable:true})
    createdByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    viewCount?: true;
}
