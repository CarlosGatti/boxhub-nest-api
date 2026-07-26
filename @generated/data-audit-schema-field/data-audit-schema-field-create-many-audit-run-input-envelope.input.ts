import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditSchemaFieldCreateManyAuditRunInput } from './data-audit-schema-field-create-many-audit-run.input';
import { Type } from 'class-transformer';

@InputType()
export class DataAuditSchemaFieldCreateManyAuditRunInputEnvelope {

    @Field(() => [DataAuditSchemaFieldCreateManyAuditRunInput], {nullable:false})
    @Type(() => DataAuditSchemaFieldCreateManyAuditRunInput)
    data!: Array<DataAuditSchemaFieldCreateManyAuditRunInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
