import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditRunCreateManyInput } from './data-audit-run-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDataAuditRunArgs {

    @Field(() => [DataAuditRunCreateManyInput], {nullable:false})
    @Type(() => DataAuditRunCreateManyInput)
    data!: Array<DataAuditRunCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
