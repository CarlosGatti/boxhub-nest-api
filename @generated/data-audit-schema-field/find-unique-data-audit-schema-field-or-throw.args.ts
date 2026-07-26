import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditSchemaFieldWhereUniqueInput } from './data-audit-schema-field-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDataAuditSchemaFieldOrThrowArgs {

    @Field(() => DataAuditSchemaFieldWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>;
}
