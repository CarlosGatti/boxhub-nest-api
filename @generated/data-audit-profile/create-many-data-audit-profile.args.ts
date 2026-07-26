import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditProfileCreateManyInput } from './data-audit-profile-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDataAuditProfileArgs {

    @Field(() => [DataAuditProfileCreateManyInput], {nullable:false})
    @Type(() => DataAuditProfileCreateManyInput)
    data!: Array<DataAuditProfileCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
