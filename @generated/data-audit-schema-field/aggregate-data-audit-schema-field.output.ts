import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DataAuditSchemaFieldCountAggregate } from './data-audit-schema-field-count-aggregate.output';
import { DataAuditSchemaFieldAvgAggregate } from './data-audit-schema-field-avg-aggregate.output';
import { DataAuditSchemaFieldSumAggregate } from './data-audit-schema-field-sum-aggregate.output';
import { DataAuditSchemaFieldMinAggregate } from './data-audit-schema-field-min-aggregate.output';
import { DataAuditSchemaFieldMaxAggregate } from './data-audit-schema-field-max-aggregate.output';

@ObjectType()
export class AggregateDataAuditSchemaField {

    @Field(() => DataAuditSchemaFieldCountAggregate, {nullable:true})
    _count?: DataAuditSchemaFieldCountAggregate;

    @Field(() => DataAuditSchemaFieldAvgAggregate, {nullable:true})
    _avg?: DataAuditSchemaFieldAvgAggregate;

    @Field(() => DataAuditSchemaFieldSumAggregate, {nullable:true})
    _sum?: DataAuditSchemaFieldSumAggregate;

    @Field(() => DataAuditSchemaFieldMinAggregate, {nullable:true})
    _min?: DataAuditSchemaFieldMinAggregate;

    @Field(() => DataAuditSchemaFieldMaxAggregate, {nullable:true})
    _max?: DataAuditSchemaFieldMaxAggregate;
}
