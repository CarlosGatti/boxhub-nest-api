import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileScalarWhereInput } from './data-audit-profile-scalar-where.input';
import { Type } from 'class-transformer';
import { DataAuditProfileUpdateManyMutationInput } from './data-audit-profile-update-many-mutation.input';

@InputType()
export class DataAuditProfileUpdateManyWithWhereWithoutAuditRunInput {

    @Field(() => DataAuditProfileScalarWhereInput, {nullable:false})
    @Type(() => DataAuditProfileScalarWhereInput)
    where!: DataAuditProfileScalarWhereInput;

    @Field(() => DataAuditProfileUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditProfileUpdateManyMutationInput)
    data!: DataAuditProfileUpdateManyMutationInput;
}
