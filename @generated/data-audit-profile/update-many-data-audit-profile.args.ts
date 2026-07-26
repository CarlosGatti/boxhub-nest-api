import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditProfileUpdateManyMutationInput } from './data-audit-profile-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DataAuditProfileWhereInput } from './data-audit-profile-where.input';

@ArgsType()
export class UpdateManyDataAuditProfileArgs {

    @Field(() => DataAuditProfileUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditProfileUpdateManyMutationInput)
    data!: DataAuditProfileUpdateManyMutationInput;

    @Field(() => DataAuditProfileWhereInput, {nullable:true})
    @Type(() => DataAuditProfileWhereInput)
    where?: DataAuditProfileWhereInput;
}
