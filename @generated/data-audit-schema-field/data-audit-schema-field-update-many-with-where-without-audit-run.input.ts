import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSchemaFieldScalarWhereInput } from './data-audit-schema-field-scalar-where.input';
import { Type } from 'class-transformer';
import { DataAuditSchemaFieldUpdateManyMutationInput } from './data-audit-schema-field-update-many-mutation.input';

@InputType()
export class DataAuditSchemaFieldUpdateManyWithWhereWithoutAuditRunInput {

    @Field(() => DataAuditSchemaFieldScalarWhereInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldScalarWhereInput)
    where!: DataAuditSchemaFieldScalarWhereInput;

    @Field(() => DataAuditSchemaFieldUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldUpdateManyMutationInput)
    data!: DataAuditSchemaFieldUpdateManyMutationInput;
}
