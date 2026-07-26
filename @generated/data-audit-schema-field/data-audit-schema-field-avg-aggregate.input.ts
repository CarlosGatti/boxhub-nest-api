import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DataAuditSchemaFieldAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    auditRunId?: true;

    @Field(() => Boolean, {nullable:true})
    occurrenceCount?: true;

    @Field(() => Boolean, {nullable:true})
    profileCoverage?: true;
}
