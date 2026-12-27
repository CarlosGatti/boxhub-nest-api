import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateManyInput } from './csp-operations-facility-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspOperationsFacilityArgs {

    @Field(() => [CspOperationsFacilityCreateManyInput], {nullable:false})
    @Type(() => CspOperationsFacilityCreateManyInput)
    data!: Array<CspOperationsFacilityCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
