import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditShareScalarWhereInput } from './data-audit-share-scalar-where.input';
import { Type } from 'class-transformer';
import { DataAuditShareUpdateManyMutationInput } from './data-audit-share-update-many-mutation.input';

@InputType()
export class DataAuditShareUpdateManyWithWhereWithoutAuditRunInput {

    @Field(() => DataAuditShareScalarWhereInput, {nullable:false})
    @Type(() => DataAuditShareScalarWhereInput)
    where!: DataAuditShareScalarWhereInput;

    @Field(() => DataAuditShareUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditShareUpdateManyMutationInput)
    data!: DataAuditShareUpdateManyMutationInput;
}
