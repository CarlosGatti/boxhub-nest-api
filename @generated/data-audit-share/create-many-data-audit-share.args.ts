import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DataAuditShareCreateManyInput } from './data-audit-share-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDataAuditShareArgs {

    @Field(() => [DataAuditShareCreateManyInput], {nullable:false})
    @Type(() => DataAuditShareCreateManyInput)
    data!: Array<DataAuditShareCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
