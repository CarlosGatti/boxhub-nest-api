import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditSchemaFieldUpdateManyMutationInput } from './data-audit-schema-field-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DataAuditSchemaFieldWhereInput } from './data-audit-schema-field-where.input';

@ArgsType()
export class UpdateManyDataAuditSchemaFieldArgs {

    @Field(() => DataAuditSchemaFieldUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldUpdateManyMutationInput)
    data!: DataAuditSchemaFieldUpdateManyMutationInput;

    @Field(() => DataAuditSchemaFieldWhereInput, {nullable:true})
    @Type(() => DataAuditSchemaFieldWhereInput)
    where?: DataAuditSchemaFieldWhereInput;
}
