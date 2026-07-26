import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutSchemaFieldsInput } from './data-audit-run-create-without-schema-fields.input';

@InputType()
export class DataAuditRunCreateOrConnectWithoutSchemaFieldsInput {

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditRunWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunCreateWithoutSchemaFieldsInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutSchemaFieldsInput)
    create!: DataAuditRunCreateWithoutSchemaFieldsInput;
}
