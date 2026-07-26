import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSchemaFieldWhereInput } from './data-audit-schema-field-where.input';
import { Type } from 'class-transformer';
import { DataAuditSchemaFieldOrderByWithRelationInput } from './data-audit-schema-field-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DataAuditSchemaFieldWhereUniqueInput } from './data-audit-schema-field-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DataAuditSchemaFieldScalarFieldEnum } from './data-audit-schema-field-scalar-field.enum';

@ArgsType()
export class FindFirstDataAuditSchemaFieldOrThrowArgs {

    @Field(() => DataAuditSchemaFieldWhereInput, {nullable:true})
    @Type(() => DataAuditSchemaFieldWhereInput)
    where?: DataAuditSchemaFieldWhereInput;

    @Field(() => [DataAuditSchemaFieldOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DataAuditSchemaFieldOrderByWithRelationInput>;

    @Field(() => DataAuditSchemaFieldWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DataAuditSchemaFieldScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DataAuditSchemaFieldScalarFieldEnum>;
}
