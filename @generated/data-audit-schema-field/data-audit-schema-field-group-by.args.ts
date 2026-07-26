import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSchemaFieldWhereInput } from './data-audit-schema-field-where.input';
import { Type } from 'class-transformer';
import { DataAuditSchemaFieldOrderByWithAggregationInput } from './data-audit-schema-field-order-by-with-aggregation.input';
import { DataAuditSchemaFieldScalarFieldEnum } from './data-audit-schema-field-scalar-field.enum';
import { DataAuditSchemaFieldScalarWhereWithAggregatesInput } from './data-audit-schema-field-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DataAuditSchemaFieldCountAggregateInput } from './data-audit-schema-field-count-aggregate.input';
import { DataAuditSchemaFieldAvgAggregateInput } from './data-audit-schema-field-avg-aggregate.input';
import { DataAuditSchemaFieldSumAggregateInput } from './data-audit-schema-field-sum-aggregate.input';
import { DataAuditSchemaFieldMinAggregateInput } from './data-audit-schema-field-min-aggregate.input';
import { DataAuditSchemaFieldMaxAggregateInput } from './data-audit-schema-field-max-aggregate.input';

@ArgsType()
export class DataAuditSchemaFieldGroupByArgs {

    @Field(() => DataAuditSchemaFieldWhereInput, {nullable:true})
    @Type(() => DataAuditSchemaFieldWhereInput)
    where?: DataAuditSchemaFieldWhereInput;

    @Field(() => [DataAuditSchemaFieldOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DataAuditSchemaFieldOrderByWithAggregationInput>;

    @Field(() => [DataAuditSchemaFieldScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DataAuditSchemaFieldScalarFieldEnum>;

    @Field(() => DataAuditSchemaFieldScalarWhereWithAggregatesInput, {nullable:true})
    having?: DataAuditSchemaFieldScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DataAuditSchemaFieldCountAggregateInput, {nullable:true})
    _count?: DataAuditSchemaFieldCountAggregateInput;

    @Field(() => DataAuditSchemaFieldAvgAggregateInput, {nullable:true})
    _avg?: DataAuditSchemaFieldAvgAggregateInput;

    @Field(() => DataAuditSchemaFieldSumAggregateInput, {nullable:true})
    _sum?: DataAuditSchemaFieldSumAggregateInput;

    @Field(() => DataAuditSchemaFieldMinAggregateInput, {nullable:true})
    _min?: DataAuditSchemaFieldMinAggregateInput;

    @Field(() => DataAuditSchemaFieldMaxAggregateInput, {nullable:true})
    _max?: DataAuditSchemaFieldMaxAggregateInput;
}
