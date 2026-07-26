import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSchemaFieldCreateWithoutAuditRunInput } from './data-audit-schema-field-create-without-audit-run.input';
import { Type } from 'class-transformer';
import { DataAuditSchemaFieldCreateOrConnectWithoutAuditRunInput } from './data-audit-schema-field-create-or-connect-without-audit-run.input';
import { DataAuditSchemaFieldUpsertWithWhereUniqueWithoutAuditRunInput } from './data-audit-schema-field-upsert-with-where-unique-without-audit-run.input';
import { DataAuditSchemaFieldCreateManyAuditRunInputEnvelope } from './data-audit-schema-field-create-many-audit-run-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DataAuditSchemaFieldWhereUniqueInput } from './data-audit-schema-field-where-unique.input';
import { DataAuditSchemaFieldUpdateWithWhereUniqueWithoutAuditRunInput } from './data-audit-schema-field-update-with-where-unique-without-audit-run.input';
import { DataAuditSchemaFieldUpdateManyWithWhereWithoutAuditRunInput } from './data-audit-schema-field-update-many-with-where-without-audit-run.input';
import { DataAuditSchemaFieldScalarWhereInput } from './data-audit-schema-field-scalar-where.input';

@InputType()
export class DataAuditSchemaFieldUncheckedUpdateManyWithoutAuditRunNestedInput {

    @Field(() => [DataAuditSchemaFieldCreateWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldCreateWithoutAuditRunInput)
    create?: Array<DataAuditSchemaFieldCreateWithoutAuditRunInput>;

    @Field(() => [DataAuditSchemaFieldCreateOrConnectWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldCreateOrConnectWithoutAuditRunInput)
    connectOrCreate?: Array<DataAuditSchemaFieldCreateOrConnectWithoutAuditRunInput>;

    @Field(() => [DataAuditSchemaFieldUpsertWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldUpsertWithWhereUniqueWithoutAuditRunInput)
    upsert?: Array<DataAuditSchemaFieldUpsertWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => DataAuditSchemaFieldCreateManyAuditRunInputEnvelope, {nullable:true})
    @Type(() => DataAuditSchemaFieldCreateManyAuditRunInputEnvelope)
    createMany?: DataAuditSchemaFieldCreateManyAuditRunInputEnvelope;

    @Field(() => [DataAuditSchemaFieldWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>>;

    @Field(() => [DataAuditSchemaFieldWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>>;

    @Field(() => [DataAuditSchemaFieldWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>>;

    @Field(() => [DataAuditSchemaFieldWhereUniqueInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>>;

    @Field(() => [DataAuditSchemaFieldUpdateWithWhereUniqueWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldUpdateWithWhereUniqueWithoutAuditRunInput)
    update?: Array<DataAuditSchemaFieldUpdateWithWhereUniqueWithoutAuditRunInput>;

    @Field(() => [DataAuditSchemaFieldUpdateManyWithWhereWithoutAuditRunInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldUpdateManyWithWhereWithoutAuditRunInput)
    updateMany?: Array<DataAuditSchemaFieldUpdateManyWithWhereWithoutAuditRunInput>;

    @Field(() => [DataAuditSchemaFieldScalarWhereInput], {nullable:true})
    @Type(() => DataAuditSchemaFieldScalarWhereInput)
    deleteMany?: Array<DataAuditSchemaFieldScalarWhereInput>;
}
