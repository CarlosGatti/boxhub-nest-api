import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditRunUpdateManyMutationInput } from './data-audit-run-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';

@ArgsType()
export class UpdateManyDataAuditRunArgs {

    @Field(() => DataAuditRunUpdateManyMutationInput, {nullable:false})
    @Type(() => DataAuditRunUpdateManyMutationInput)
    data!: DataAuditRunUpdateManyMutationInput;

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;
}
