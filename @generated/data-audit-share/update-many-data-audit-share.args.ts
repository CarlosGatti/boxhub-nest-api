import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditShareUpdateManyMutationInput } from './data-audit-share-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DataAuditShareWhereInput } from './data-audit-share-where.input';

@ArgsType()
export class UpdateManyDataAuditShareArgs {

    @Field(() => DataAuditShareUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditShareUpdateManyMutationInput)
    data!: DataAuditShareUpdateManyMutationInput;

    @Field(() => DataAuditShareWhereInput, {nullable:true})
    @Type(() => DataAuditShareWhereInput)
    where?: DataAuditShareWhereInput;
}
