import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSchemaFieldCreateWithoutAuditRunInput } from './data-audit-schema-field-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditSchemaFieldCreateOrConnectWithoutAuditRunInput } from './data-audit-schema-field-create-or-connect-without-audit-run.input';
import { DataAuditSchemaFieldCreateManyAuditRunInputEnvelope } from './data-audit-schema-field-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditSchemaFieldWhereUniqueInput } from './data-audit-schema-field-where-unique.input';

@InputType()
export class DataAuditSchemaFieldUncheckedCreateNestedManyWithoutAuditRunInput {

    @Field(() => [DataAuditSchemaFieldCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldCreateWithoutAuditRunInput)
    create?: Array<DataAuditSchemaFieldCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditSchemaFieldCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditSchemaFieldCreateOrConnectWithoutAuditRunInput>;

    @Field(() => DataAuditSchemaFieldCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditSchemaFieldCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditSchemaFieldCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditSchemaFieldWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>>;
}
