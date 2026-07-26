import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DataAuditSchemaFieldAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    auditRunId?: number;

    @Field(() => Float, {nullable:true})
    occurrenceCount?: number;

    @Field(() => Float, {nullable:true})
    profileCoverage?: number;
}
