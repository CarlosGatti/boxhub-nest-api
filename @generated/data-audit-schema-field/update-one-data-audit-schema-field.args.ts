import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSchemaFieldUpdateInput } from './data-audit-schema-field-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DataAuditSchemaFieldWhereUniqueInput } from './data-audit-schema-field-where-unique.input';

@ArgsType()
export class UpdateOneDataAuditSchemaFieldArgs {

    @Field(() => DataAuditSchemaFieldUpdateInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldUpdateInput)
    data!: DataAuditSchemaFieldUpdateInput;

    @Field(() => DataAuditSchemaFieldWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>;
}
